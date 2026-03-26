
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Sun, Moon, LayoutGrid, User, Lock, LogOut, Check, X, Loader2, ChevronRight, Settings, KeyRound, Activity } from 'lucide-react';
import UserProfileModal from './UserProfileModal';
import ConsultationModal from './ConsultationModal';
import ChangePasswordModal from './ChangePasswordModal'; // Ensure this is relative ./
import { authService, LoginResponseData } from '../services/authService';
import { CURRENT_DOMAIN } from '../config';

interface NavbarProps {
  onContactClick?: () => void;
  onSelectWorkbench?: () => void;
  darkMode?: boolean;
  toggleTheme?: () => void;
  isLoggedIn?: boolean;
  username?: string;
  onLogin?: (username: string, password: string) => Promise<void>;
  onLogout?: () => Promise<void> | void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onContactClick, 
  onSelectWorkbench, 
  darkMode, 
  toggleTheme,
  isLoggedIn = false,
  username = '',
  onLogin,
  onLogout
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [loginPopoverOpen, setLoginPopoverOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  
  // Trial Modal State
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  
  // Profile Modal State
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentUserData, setCurrentUserData] = useState<LoginResponseData | null>(null);
  const [avatarBlobUrl, setAvatarBlobUrl] = useState<string | null>(null);

  // Change Password Modal State
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

  // Login Form State
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Toast State
  const [toast, setToast] = useState<{type: 'success' | 'error' | 'warning', title: string, message: string} | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loginBtnRef = useRef<HTMLDivElement>(null);
  const userBtnRef = useRef<HTMLDivElement>(null);

  const showToast = (type: 'success' | 'error' | 'warning', title: string, message: string) => {
    window.dispatchEvent(new CustomEvent('xer-toast', {
      detail: { type, title, message }
    }));
  };

  // Sync current user data when logged in
  useEffect(() => {
    if (isLoggedIn) {
        const user = authService.getCurrentUser();
        setCurrentUserData(user);
        
        // Asynchronously load avatar from IndexedDB/Network to get Blob URL
        if (user && user.avatar) {
            authService.loadUserAvatar(user.avatar).then(url => {
                setAvatarBlobUrl(url);
            });
        } else {
            setAvatarBlobUrl(null);
        }
        
        // --- PRE-FETCH LEADERBOARD DATA ---
        setTimeout(() => {
            authService.getLeaderboard(1).catch(e => console.debug("Background fetch LB 1 failed", e));
            authService.getLeaderboard(2).catch(e => console.debug("Background fetch LB 2 failed", e));
        }, 1000); 
    }
  }, [isLoggedIn, username]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen for global toast events
  useEffect(() => {
    // 1. Force Logout Handler (triggered by API 401)
    const handleForceLogout = () => {
      if (isLoggedIn) {
        showToast('error', 'SESSION TIMEOUT', '登录已过期，请重新登录');
        if (onLogout) onLogout();
        setUserMenuOpen(false);
      }
    };
    
    window.addEventListener('xer-auth-expired', handleForceLogout);

    if (!isLoggedIn) {
        return () => window.removeEventListener('xer-auth-expired', handleForceLogout);
    }

    // 2. Interval Check (Client-side expiry calculation)
    const tokenCheckInterval = setInterval(() => {
      const isValid = authService.checkTokenValidity();
      console.log(`[Token Check] Valid: ${isValid}, Time: ${new Date().toLocaleTimeString()}`);
      
      if (!isValid) {
        handleForceLogout();
      }
    }, 5000); // Check every 5 seconds

    return () => {
        clearInterval(tokenCheckInterval);
        window.removeEventListener('xer-auth-expired', handleForceLogout);
    };
  }, [isLoggedIn, onLogout]);

  // Click outside to close popovers
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (loginBtnRef.current && !loginBtnRef.current.contains(event.target as Node)) {
        setLoginPopoverOpen(false);
      }
      if (userBtnRef.current && !userBtnRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const y = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginForm.username || !loginForm.password) {
        showToast('error', 'INPUT ERROR', '请输入用户名和密码');
        return;
    }

    setIsLoggingIn(true);
    
    try {
        if (onLogin) {
            await onLogin(loginForm.username, loginForm.password);
            setLoginPopoverOpen(false);
            showToast('success', 'SYSTEM NOTIFICATION', '登录成功，欢迎回来');
            setLoginForm(prev => ({ ...prev, password: '' }));
        }
    } catch (error: any) {
        showToast('error', 'LOGIN FAILED', error.message || '用户名或密码错误');
    } finally {
        setIsLoggingIn(false);
    }
  };

  const handleLogoutClick = async () => {
    if (onLogout) {
      await onLogout();
    }
    setUserMenuOpen(false);
    showToast('success', 'SYSTEM NOTIFICATION', '登出成功');
  };

  const handleWorkbenchClick = () => {
    if (!isLoggedIn) {
      showToast('error', 'SYSTEM NOTIFICATION', '请先登录后使用工作台');
      setLoginPopoverOpen(true);
      return;
    }
    // Pre-check token validity before opening selector
    if (!authService.checkTokenValidity()) {
        showToast('error', 'SESSION EXPIRED', '会话已过期，请重新登录');
        if (onLogout) onLogout();
        return;
    }
    onSelectWorkbench?.();
  };

  const openProfile = () => {
      setUserMenuOpen(false);
      setIsProfileOpen(true);
  };

  const openChangePassword = () => {
      setUserMenuOpen(false);
      setIsChangePasswordOpen(true);
  };

  const openTrialModal = () => {
      setLoginPopoverOpen(false);
      setIsTrialModalOpen(true);
  };

  const getAvatarUrl = (avatarPath?: string | null) => {
    if (!avatarPath) return null;
    // Handle Blob URL
    if (avatarPath.startsWith('blob:')) return avatarPath;
    // Handle Data URI or Absolute URL
    if (avatarPath.startsWith('http') || avatarPath.startsWith('data:')) return avatarPath;
    // Handle Relative Path
    return `${CURRENT_DOMAIN}${avatarPath}`;
  };

  // Callback to handle user updates from the modal (Avatar/Profile sync)
  const handleUserUpdate = (newData: LoginResponseData) => {
    // 1. Update text info immediately
    setCurrentUserData(newData);
    
    // 2. Refresh Avatar Blob
    // If newData.avatar is already a blob URL (returned by updated getUserDetail logic), loadUserAvatar will return it as is.
    // If it's a path, it will fetch fresh.
    if (newData.avatar) {
        authService.loadUserAvatar(newData.avatar).then(url => {
            setAvatarBlobUrl(url);
        });
    } else {
        setAvatarBlobUrl(null);
    }
  };

  const displayUsername = currentUserData?.nickname || username;
  const shortName = displayUsername.length > 5 ? `${displayUsername.slice(0, 3)}...` : displayUsername;
  // Use the loaded blob URL if available, otherwise fall back to the path in user data
  const avatarUrl = getAvatarUrl(avatarBlobUrl || currentUserData?.avatar);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex justify-between items-center h-12">
          {/* Left: Logo */}
          <div className="flex items-center cursor-pointer flex-shrink-0" onClick={() => window.open('/stream', '_blank')}>
            <span className={`text-xl font-bold tracking-tight transition-colors font-display ${darkMode && !scrolled ? 'text-white' : 'text-slate-900 dark:text-white'}`}>Xer</span>
          </div>
          
          {/* Center: Navigation Links */}
          <div className={`hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-medium transition-colors absolute left-[45%] top-1/2 transform -translate-x-1/2 -translate-y-1/2 ${darkMode && !scrolled ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
            <button onClick={() => scrollToSection('home')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">首页</button>
            <button onClick={() => scrollToSection('products')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">产品</button>
            <button onClick={() => scrollToSection('cases')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">客户案例</button>
            <button onClick={() => scrollToSection('capabilities')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">核心能力</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">服务方式</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">关于我们</button>
            <button onClick={() => scrollToSection('business')} className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors focus:outline-none">商务合作</button>
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center space-x-4 flex-shrink-0">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 flex items-center px-0.5 border ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-200 border-slate-300'
              }`}
            >
              <div className="absolute inset-0 flex justify-between items-center px-1.5 pointer-events-none">
                  <Sun size={10} className={`transition-opacity duration-300 ${darkMode ? 'opacity-50 text-slate-500' : 'opacity-100 text-yellow-600'}`} />
                  <Moon size={10} className={`transition-opacity duration-300 ${darkMode ? 'opacity-100 text-violet-300' : 'opacity-50 text-slate-400'}`} />
              </div>
              <div className={`relative w-5 h-5 rounded-full shadow-sm transform transition-all duration-300 bg-white flex items-center justify-center ${darkMode ? 'translate-x-6' : 'translate-x-0'}`}>
                 {darkMode ? <Moon size={10} className="text-violet-400" /> : <Sun size={10} className="text-yellow-500" />}
              </div>
            </button>

            {/* Divider */}
            <div className={`h-6 w-px ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}></div>

            {/* Login / User Section */}
            {isLoggedIn ? (
              <div className="relative" ref={userBtnRef}>
                <button 
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${darkMode ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                  title={displayUsername}
                >
                  <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center overflow-hidden border border-violet-200">
                      {avatarUrl ? (
                          <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                      ) : (
                          <User size={14} className="text-violet-600"/>
                      )}
                  </div>
                  <span>{shortName}</span>
                </button>

                {/* User Menu Popover */}
                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-4 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 animate-in fade-in zoom-in-95 duration-200 transform origin-top-right z-50">
                     <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-violet-600 overflow-hidden">
                           {avatarUrl ? <img src={avatarUrl} className="w-full h-full object-cover"/> : <User size={20}/>}
                        </div>
                        <div className="overflow-hidden">
                           <div className="font-bold text-slate-900 truncate" title={displayUsername}>{displayUsername}</div>
                           <div className="text-xs text-emerald-500 flex items-center mt-0.5"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"></div>已登录</div>
                        </div>
                     </div>
                     <button 
                       onClick={openProfile}
                       className="w-full flex items-center space-x-2 py-2.5 px-3 rounded-xl hover:bg-slate-50 text-slate-700 transition-colors font-medium text-sm mb-1 text-left"
                     >
                        <Settings size={16}/>
                        <span>个人中心 / 龙虎榜</span>
                     </button>
                     <button 
                       onClick={openChangePassword}
                       className="w-full flex items-center space-x-2 py-2.5 px-3 rounded-xl hover:bg-slate-50 text-slate-700 transition-colors font-medium text-sm mb-1 text-left"
                     >
                        <KeyRound size={16}/>
                        <span>修改密码</span>
                     </button>
                     <button 
                       onClick={handleLogoutClick}
                       className="w-full flex items-center space-x-2 py-2.5 px-3 rounded-xl hover:bg-red-50 text-red-600 transition-colors font-medium text-sm text-left"
                     >
                        <LogOut size={16}/>
                        <span>退出登录</span>
                     </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="relative" ref={loginBtnRef}>
                <button 
                  onClick={() => setLoginPopoverOpen(!loginPopoverOpen)}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${darkMode ? 'text-slate-200 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  <User size={18} />
                  <span>登录</span>
                </button>

                {/* Login Popover */}
                {loginPopoverOpen && (
                  <div className="absolute top-full -right-60 mt-4 w-[320px] bg-white rounded-2xl shadow-2xl border border-slate-100 p-6 animate-in fade-in zoom-in-95 duration-200 transform origin-top-right z-50">
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold text-slate-900">欢迎回来</h3>
                      <p className="text-xs text-slate-500 mt-1">登录 QuantNova Xer 账户</p>
                    </div>

                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                       <div className="relative group">
                          <User size={16} className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-violet-500 transition-colors"/>
                          <input 
                            type="text" 
                            placeholder="用户名" 
                            value={loginForm.username}
                            onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all text-slate-800 placeholder-slate-400"
                          />
                       </div>
                       <div className="relative group">
                          <Lock size={16} className="absolute left-3 top-3.5 text-slate-400 group-focus-within:text-violet-500 transition-colors"/>
                          <input 
                            type="password" 
                            placeholder="密码" 
                            value={loginForm.password}
                            onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-100 focus:border-violet-500 transition-all text-slate-800 placeholder-slate-400"
                          />
                       </div>

                       <button 
                         type="submit" 
                         disabled={isLoggingIn}
                         className="w-full bg-[#0B0F19] text-white py-3 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2"
                       >
                          {isLoggingIn ? <Loader2 size={16} className="animate-spin"/> : <span>立即登录</span>}
                          {!isLoggingIn && <ChevronRight size={16}/>}
                       </button>
                    </form>
                    
                    <div className="mt-4 flex justify-between text-xs text-slate-400">
                       <button className="hover:text-slate-600">忘记密码?</button>
                       <button 
                         className="hover:text-violet-600 font-medium"
                         onClick={openTrialModal}
                       >
                         申请试用
                       </button>
                    </div>
                    
                  </div>
                )}
              </div>
            )}

            {/* Workbench Button */}
            <button 
              onClick={handleWorkbenchClick}
              className="bg-[#0B0F19] hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-slate-900/20 transition-all transform hover:scale-105 flex items-center space-x-2"
            >
              <LayoutGrid size={18} />
              <span>选择工作台</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className={`md:hidden ${darkMode ? 'text-white' : 'text-slate-600'}`}>
            <Menu />
          </div>
        </div>
      </nav>

      {/* Profile Modal */}
      {currentUserData && (
          <UserProfileModal 
            isOpen={isProfileOpen}
            onClose={() => setIsProfileOpen(false)}
            currentUser={currentUserData}
            onUpdateUser={handleUserUpdate}
            onOpenContact={() => setIsTrialModalOpen(true)}
            onChangePassword={() => setIsChangePasswordOpen(true)} // Added prop
          />
      )}

      {/* Change Password Modal */}
      <ChangePasswordModal 
        isOpen={isChangePasswordOpen}
        onClose={() => setIsChangePasswordOpen(false)}
      />

      {/* Trial Application Modal */}
      <ConsultationModal 
        isOpen={isTrialModalOpen}
        type="trial"
        onClose={() => setIsTrialModalOpen(false)}
      />
    </>
  );
};

export default Navbar;
