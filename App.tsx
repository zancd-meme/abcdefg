
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import AdminPanel from './components/AdminPanel';
import WorkbenchSelector from './components/WorkbenchSelector';
import GlobalToast from './components/GlobalToast';
import { DataProvider } from './contexts/DataContext';
import { authService } from './services/authService';
import { CURRENT_DOMAIN } from './config';

import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CaseDetail from './pages/CaseDetail';
import AceIntermediate from './pages/AceIntermediate';
import AceFullLinkExperience from './pages/AceFullLinkExperience';
import AceMetricEnhancement from './pages/AceMetricEnhancement';
import DemoPage from './pages/DemoPage';
import KnowledgeSystem from './pages/KnowledgeSystem';
import ArchitecturePage from './pages/ArchitecturePage';

import ScrollToTop from './components/ScrollToTop';

// ... (existing imports)

function AppContent({
  darkMode,
  toggleTheme,
  user,
  handleLogin,
  handleLogout,
  setIsContactOpen,
  setIsSelectorOpen,
  handleSystemSelect,
  isContactOpen,
  isAdminOpen,
  setIsAdminOpen,
  isSelectorOpen
}: any) {
  const location = useLocation();
  const hideNavAndFooterRoutes = [
    '/capabilities/ace-metric-enhancement',
    '/capabilities/ace-full-link',
    '/capabilities/ace-experience',
    '/tools/modules',
    '/demo/modules',
    '/systems/knowledge'
  ];
  const shouldHide = hideNavAndFooterRoutes.includes(location.pathname);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-[#0B0F19] text-slate-100' : 'bg-[#F9FAFB] text-slate-900'} font-sans selection:bg-violet-200 selection:text-violet-900`}>
      {!shouldHide && (
        <Navbar 
          onContactClick={() => setIsContactOpen(true)} 
          onSelectWorkbench={() => setIsSelectorOpen(true)}
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          isLoggedIn={!!user}
          username={user || ''}
          onLogin={handleLogin}
          onLogout={handleLogout}
        />
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} user={user} />} />
          <Route path="/products" element={<Navigate to="/#products" replace />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cases" element={<Navigate to="/#cases" replace />} />
          <Route path="/cases/:id" element={<CaseDetail />} />
          <Route path="/capabilities" element={<Navigate to="/#capabilities" replace />} />
          <Route path="/capabilities/ace-experience" element={<AceIntermediate />} />
          <Route path="/capabilities/ace-full-link" element={<AceFullLinkExperience />} />
          <Route path="/capabilities/ace-metric-enhancement" element={<AceMetricEnhancement />} />
          <Route path="/services" element={<Navigate to="/#services" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/business" element={<Navigate to="/#business" replace />} />
          
          {/* Demo Routes */}
          <Route path="/demo/system" element={<DemoPage title="系统产品 Demo" />} />
          <Route path="/demo/data" element={<DemoPage title="数据产品 Demo" />} />
          <Route path="/demo/modules" element={<ArchitecturePage />} />
          <Route path="/systems/tai" element={<DemoPage title="TAI 系统展示" />} />
          <Route path="/systems/ace" element={<DemoPage title="ACE 系统展示" />} />
          <Route path="/systems/knowledge" element={<KnowledgeSystem />} />
          <Route path="/tools/modules" element={<ArchitecturePage />} />
          <Route path="/systems/precision" element={<DemoPage title="精度展示系统" />} />
        </Routes>
      </main>
      {!shouldHide && (
        <div className="snap-start">
          <Footer />
        </div>
      )}
      
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
      
      <WorkbenchSelector 
        isOpen={isSelectorOpen}
        onClose={() => setIsSelectorOpen(false)}
        onSelect={handleSystemSelect}
      />

      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)}
      />
      <GlobalToast />
    </div>
  );
}

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  // Auth State
  const [user, setUser] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      // Prefer realName for display, fallback to username
      setUser(currentUser.realName || currentUser.username);
    }

    // Theme initialization
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  // Login Handler using the service
  const handleLogin = async (username: string, password: string) => {
    try {
      const data = await authService.login(username, password);
      setUser(data.realName || data.username);
      return Promise.resolve();
    } catch (error: any) {
      return Promise.reject(error);
    }
  };

  // Logout Handler
  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
  };

  const handleSystemSelect = (systemId: string) => {
    // Security check before navigation
    if (!authService.checkTokenValidity()) {
        window.dispatchEvent(new Event('xer-auth-expired'));
        setIsSelectorOpen(false);
        return;
    }

    // Note: We intentionally do NOT close the selector here (setIsSelectorOpen(false))
    // to allow the user to select multiple systems if needed.
    
    switch (systemId) {
      case 'xer_mgmt':
        window.open(`${CURRENT_DOMAIN}/function_home`, '_blank');
        break;
      case 'data_audit':
        window.open(`${CURRENT_DOMAIN}/check`, '_blank');
        break;
      case 'spider_foundation':
        window.open(`${CURRENT_DOMAIN}/craw`, '_blank');
        break;
      case 'ace_evolution':
        window.open('/evolutionai.html', '_blank');
        break;
      case 'tai_scoring':
        window.open('/tai.html', '_blank');
        break;
      case 'ai_foundation':
        window.open('/dashboard', '_blank');
        break;
      case 'internal_model_platform':
        window.open('/aibase.html', '_blank');
        break;
      case 'indicator_enhance':
        window.open('/indicator_enhance.html', '_blank');
        break;
      case 'data_production':
        window.open('/data_production_line.html', '_blank');
        break;
      case 'pipeline':
        window.open('/pms.html', '_blank');
        break;
      case 'coo':
        window.open('/TheCoo.html', '_blank');
        break;
      case 'processMonitor':
        window.open('/cockpit.html', '_blank');
        break;
      case 'accuracy_tracking':
        window.open('/accuracy.html', '_blank');
        break;
      default:
        window.dispatchEvent(new CustomEvent('xer-toast', {
          detail: {
            type: 'warning',
            title: 'SYSTEM NOTIFICATION',
            message: '系统正在建设中，敬请期待！'
          }
        }));
    }
  };

  return (
    <DataProvider>
      <Router>
        <ScrollToTop />
        <AppContent 
          darkMode={darkMode}
          toggleTheme={toggleTheme}
          user={user}
          handleLogin={handleLogin}
          handleLogout={handleLogout}
          setIsContactOpen={setIsContactOpen}
          setIsSelectorOpen={setIsSelectorOpen}
          handleSystemSelect={handleSystemSelect}
          isContactOpen={isContactOpen}
          isAdminOpen={isAdminOpen}
          setIsAdminOpen={setIsAdminOpen}
          isSelectorOpen={isSelectorOpen}
        />
      </Router>
    </DataProvider>
  );
}

export default App;
