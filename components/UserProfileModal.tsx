
import React, { useState, useEffect, useRef } from 'react';
import { 
  X, User, Crown, Gamepad2, AlertTriangle
} from 'lucide-react';
import { authService, LoginResponseData, LeaderboardEntry } from '../services/authService';
import { CURRENT_DOMAIN } from '../config';
import ImageCropper from './ImageCropper';
import { ALL_LEVELS_INFO, WORKBENCH_LIST } from './user-profile/constants';
import ProfileSidebar from './user-profile/ProfileSidebar';
import ProfileForm from './user-profile/ProfileForm';
import LeaderboardTab from './user-profile/LeaderboardTab';
import GamesTab from './user-profile/GamesTab';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: LoginResponseData;
  onUpdateUser: (data: LoginResponseData) => void;
  onOpenContact: () => void;
  onChangePassword: () => void;
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({ 
  isOpen, onClose, currentUser, onUpdateUser, onOpenContact, onChangePassword 
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'leaderboard' | 'games'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [genderToast, setGenderToast] = useState<string | null>(null);
  const [cardBgIndex, setCardBgIndex] = useState(0);
  
  // Expanded form data to match API
  const [formData, setFormData] = useState<Partial<LoginResponseData>>({});
  
  // Avatar handling (New Logic)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cropperSrc, setCropperSrc] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null); // Actual file to upload
  
  const [myScores, setMyScores] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (isOpen) {
      loadUserData();
      
      // Load My Scores (Now Async)
      authService.getMyBestScores().then(scores => {
          setMyScores(scores);
      });
    }
  }, [isOpen, currentUser.userId]);

  const loadUserData = async () => {
    setIsLoadingData(true);
    try {
      const userId = localStorage.getItem('userId');
      if (userId) {
        const detail = await authService.getUserDetail(userId);
        
        setFormData({
          username: detail.username, // nickname
          realName: detail.realName || '陆远', 
          email: detail.email || 'luyuan@citics.com',
          phone: detail.phone || '139****8888',
          birthday: detail.birthday,
          organization: detail.company || '德勤风驭 (DTT RiskX)',
          position: detail.position || '投行委副总裁 (VP)',
          gender: detail.gender,
          wechat: detail.wechat || 'luyuan_ibd',
          avatar: detail.avatar // Blob URL
        });
      } else {
        setFormData({
          username: '测试账户',
          nickname: '测试账户',
          realName: currentUser.realName || 'User',
          email: currentUser.email || 'researcher@quantnova.ai',
          organization: '德勤风驭',
          position: '数据工程师',
          phone: '1860055xxxx',
          wechat: 'weixinxxxxxx',
          gender: 1
        });
      }
    } catch (error) {
      console.error("Failed to load user info:", error);
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setCropperSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
      // Clear input so same file can be selected again if needed
      e.target.value = '';
    }
  };

  const handleCropComplete = (blob: Blob) => {
    // 1. Create Display URL
    const url = URL.createObjectURL(blob);
    setAvatarPreview(url);
    
    // 2. Prepare File for Upload
    const file = new File([blob], "avatar.png", { type: "image/png" });
    setAvatarFile(file);
    
    // 3. Close Cropper
    setCropperSrc(null);
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      // 1. Upload Avatar if changed
      let avatarChanged = false;
      if (avatarFile) {
        await authService.uploadAvatar(avatarFile);
        avatarChanged = true;
      }

      // 2. Save User Info
      const userId = localStorage.getItem('userId');
      const payload = {
        id: Number(userId),
        username: formData.username, // This is nickname in form
        realName: formData.realName,
        email: formData.email,
        phone: formData.phone,
        birthday: formData.birthday,
        company: formData.organization, // mapped from organization
        position: formData.position,
        gender: formData.gender,
        wechat: formData.wechat
      };

      await authService.saveUserInfo(payload);

      // 3. Refresh Local Data
      const freshDetail = await authService.getUserDetail(Number(userId), avatarChanged);
      
      setFormData({
          username: freshDetail.username,
          realName: freshDetail.realName,
          email: freshDetail.email,
          phone: freshDetail.phone,
          birthday: freshDetail.birthday,
          organization: freshDetail.company,
          position: freshDetail.position,
          gender: freshDetail.gender,
          wechat: freshDetail.wechat,
          avatar: freshDetail.avatar
      });
      
      onUpdateUser(freshDetail as unknown as LoginResponseData);

      setIsEditing(false);
      setAvatarFile(null);
      // We keep avatarPreview if just saved, or let it sync from formData
    } catch (error) {
      console.error("Failed to save profile:", error);
      alert("保存失败，请稍后重试");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const val = Number(e.target.value);
      setFormData({...formData, gender: val});
      
      if (val >= 3) {
          setGenderToast("系统识别到你出现了性别认知错误，建议出门左转放入不可回收垃圾桶中");
          setTimeout(() => setGenderToast(null), 3000);
      }
  };

  // Helper to resolve avatar URL
  const getAvatarUrl = () => {
    if (avatarPreview) return avatarPreview;
    
    const avatar = formData.avatar || currentUser.avatar;
    if (!avatar) return null;
    
    if (avatar.startsWith('blob:') || avatar.startsWith('data:') || avatar.startsWith('http')) {
        return avatar;
    }
    return `${CURRENT_DOMAIN}${avatar}`;
  };

  // Calculate User Level
  const calculateLevel = () => {
    // 1. Check Workbench Permissions Count
    const userPermissions = currentUser.permissions || [];
    let authorizedCount = 0;
    
    // Count how many defined workbenches the user has access to
    WORKBENCH_LIST.forEach(wb => {
        // Exclude specific workbenches from counting if needed, but requirements say "number of workbench permissions"
        if (userPermissions.includes(wb.code)) {
            authorizedCount++;
        }
    });

    // Priority Rule: Workbench Authorization > Information Completeness
    
    // T3: 5 or more workbenches
    if (authorizedCount >= 5) return 'T3';
    
    // T2: 2 or more workbenches
    if (authorizedCount >= 2) return 'T2';

    // 2. Check Information Completeness for T1
    const { realName, organization, position, phone, email } = formData;
    const isInfoComplete = !!(
        realName && 
        organization && 
        position && 
        phone && 
        email
    );

    // T1: Complete Info
    if (isInfoComplete) return 'T1';
    
    // T0: Default
    return 'T0';
  };

  const getCurrentLevelInfo = (level: string) => {
      return ALL_LEVELS_INFO.find(l => l.level === level) || ALL_LEVELS_INFO[0];
  };

  if (!isOpen) return null;

  const currentLevel = calculateLevel();
  const levelInfo = getCurrentLevelInfo(currentLevel);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 overflow-hidden flex flex-col animate-in fade-in duration-300">
      
      {/* --- Image Cropper Modal (Nested) --- */}
      {cropperSrc && (
        <ImageCropper 
          imageSrc={cropperSrc}
          onCancel={() => setCropperSrc(null)}
          onCrop={handleCropComplete}
        />
      )}

      {/* --- Gender Selection Toast --- */}
      {genderToast && (
         <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-top-5">
            <div className="bg-amber-100 border border-amber-200 text-amber-800 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 backdrop-blur-md">
               <AlertTriangle size={20} className="text-amber-600 flex-shrink-0"/>
               <span className="font-bold text-sm leading-snug">{genderToast}</span>
            </div>
         </div>
      )}

      {/* --- Top Navigation Bar --- */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center z-50 shadow-sm flex-shrink-0">
         <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
               <div>
                  <h1 className="text-lg font-bold text-slate-900 leading-none">用户中心</h1>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">User Center & Arcade</span>
               </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="hidden md:flex space-x-1 bg-slate-100 p-1 rounded-xl">
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center space-x-2 px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                   <User size={16}/>
                   <span>个人资料</span>
                </button>
                <button 
                  onClick={() => setActiveTab('leaderboard')}
                  className={`flex items-center space-x-2 px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'leaderboard' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                   <Crown size={16}/>
                   <span>全球英雄榜</span>
                </button>
                <button 
                  onClick={() => setActiveTab('games')}
                  className={`flex items-center space-x-2 px-5 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'games' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                   <Gamepad2 size={16}/>
                   <span>能力训练场</span>
                </button>
            </nav>
         </div>

         <div className="flex items-center space-x-4">
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
               <X size={24}/>
            </button>
         </div>
      </div>

      {/* --- Main Content Area (Full Screen) --- */}
      <div className="flex-1 overflow-y-auto bg-[#F9FAFB] custom-scrollbar">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-full">
            
            {/* 1. PROFILE TAB */}
            {activeTab === 'profile' && (
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
                  {/* Left Sidebar Info - Business Card Style */}
                  <div className="lg:col-span-4 relative z-10">
                     <ProfileSidebar 
                        formData={formData}
                        currentUser={currentUser}
                        avatarUrl={getAvatarUrl()}
                        cardBgIndex={cardBgIndex}
                        setCardBgIndex={setCardBgIndex}
                        fileInputRef={fileInputRef}
                        handleFileSelect={handleFileSelect}
                        levelInfo={levelInfo}
                        onChangePassword={onChangePassword}
                     />
                  </div>

                  {/* Right Form */}
                  <div className="lg:col-span-8">
                     <ProfileForm 
                        formData={formData}
                        setFormData={(data) => setFormData({...formData, ...data})}
                        isEditing={isEditing}
                        setIsEditing={setIsEditing}
                        isSaving={isSaving}
                        isLoadingData={isLoadingData}
                        handleSaveProfile={handleSaveProfile}
                        handleGenderChange={handleGenderChange}
                        currentUser={currentUser}
                        onOpenContact={onOpenContact}
                     />
                  </div>
               </div>
            )}

            {/* 2. LEADERBOARD TAB */}
            {activeTab === 'leaderboard' && (
               <LeaderboardTab currentUser={currentUser} />
            )}

            {/* 3. GAMES TAB */}
            {activeTab === 'games' && (
               <GamesTab />
            )}

         </div>
      </div>
    </div>
  );
};

export default UserProfileModal;
