
import React, { RefObject } from 'react';
import { 
  User, Edit2, Palette, Mail, Phone, MessageCircle, Briefcase, KeyRound 
} from 'lucide-react';
import { LoginResponseData } from '../../services/authService';
import { CARD_GRADIENTS, ALL_LEVELS_INFO } from './constants';

interface ProfileSidebarProps {
  formData: Partial<LoginResponseData>;
  currentUser: LoginResponseData;
  avatarUrl: string | null;
  cardBgIndex: number;
  setCardBgIndex: (index: React.SetStateAction<number>) => void;
  fileInputRef: RefObject<HTMLInputElement>;
  handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  levelInfo: typeof ALL_LEVELS_INFO[0];
  onChangePassword: () => void;
}

const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  formData,
  currentUser,
  avatarUrl,
  cardBgIndex,
  setCardBgIndex,
  fileInputRef,
  handleFileSelect,
  levelInfo,
  onChangePassword
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col h-auto relative duration-300">
        {/* Decorative Top Background - Clickable to change color */}
        <div 
            className={`h-24 bg-gradient-to-r ${CARD_GRADIENTS[cardBgIndex]} relative overflow-hidden cursor-pointer group/bg transition-colors duration-500 rounded-t-2xl`}
            onClick={() => setCardBgIndex((prev) => (prev + 1) % CARD_GRADIENTS.length)}
            title="点击更换名片主题"
        >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            
            {/* Theme Change Hint */}
            <div className="absolute top-3 right-3 text-white/50 opacity-0 group-hover/bg:opacity-100 transition-opacity">
                <Palette size={16} />
            </div>
        </div>

        {/* Avatar Container (Overlapping) */}
        <div className="relative -mt-12 px-6 flex justify-center">
            <div 
                className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-white overflow-hidden cursor-pointer group relative ring-1 ring-slate-100"
                onClick={() => fileInputRef.current?.click()}
            >
                {avatarUrl ? (
                    <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover"/> 
                ) : (
                    <User size={48} className="w-full h-full p-4 text-slate-300"/>
                )}
                
                {/* Upload Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                        <Edit2 className="text-white" size={16}/>
                    </div>
                </div>
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileSelect}
                />
            </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 pt-3 flex-1 flex flex-col items-center text-center">
            {/* Nickname & Role */}
            <h2 className="text-xl font-bold text-slate-900">{formData.username || currentUser.username}</h2>
            <div className="flex items-center gap-2 mt-2 mb-4">
                {/* Level Tag with Tooltip (Enhanced) */}
                <div className="relative group/level cursor-help">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${levelInfo.bg}`}>
                        {levelInfo.label.split(' ')[0]}
                    </span>
                    {/* Enhanced Tooltip (Glassmorphism & Position) */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-white/90 backdrop-blur-xl border border-white/20 text-slate-700 text-xs rounded-xl shadow-2xl opacity-0 group-hover/level:opacity-100 transition-opacity pointer-events-none z-50 text-left overflow-hidden ring-1 ring-slate-900/5">
                        <div className="bg-slate-50/50 p-3 border-b border-slate-100/50 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-center">
                            用户等级权益说明
                        </div>
                        <div className="p-4 space-y-3">
                            {ALL_LEVELS_INFO.map((lvl) => (
                                <div key={lvl.level} className="flex items-start gap-3">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold border whitespace-nowrap min-w-[60px] text-center ${lvl.bg}`}>
                                        {lvl.label.split(' ')[0]}
                                    </span>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-[10px] text-slate-900 mb-0.5">{lvl.label.split(' ')[1]?.replace(/[()]/g, '') || lvl.label}</span>
                                        <span className="leading-snug opacity-80 text-[10px]">{lvl.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {/* Arrow pointing up */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-8 border-transparent border-b-white/90"></div>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-slate-100 mb-4"></div>

            {/* Info Details (Left Aligned) */}
            <div className="w-full space-y-3 text-left">
                {/* Real Name */}
                <div className="flex items-center gap-3 text-slate-700 group">
                    <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-100 transition-colors">
                        <User size={14} />
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Name</div>
                        <div className="text-xs font-semibold">{formData.realName || '未填写'}</div>
                    </div>
                </div>

                {/* Organization & Position */}
                <div className="flex items-center gap-3 text-slate-700 group">
                    <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-100 transition-colors">
                        <Briefcase size={14} />
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Work</div>
                        <div className="text-xs font-semibold">{formData.organization || '未填写公司'}</div>
                        <div className="text-[10px] text-slate-500">{formData.position || '未填写职位'}</div>
                    </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3 text-slate-700 group">
                    <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-100 transition-colors">
                        <Mail size={14} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Email</div>
                        <div className="text-xs font-semibold truncate" title={formData.email}>{formData.email || '未填写'}</div>
                    </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 text-slate-700 group">
                    <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-100 transition-colors">
                        <Phone size={14} />
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Phone</div>
                        <div className="text-xs font-semibold">{formData.phone || '未填写'}</div>
                    </div>
                </div>

                    {/* WeChat */}
                    <div className="flex items-center gap-3 text-slate-700 group">
                    <div className="w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-slate-100 transition-colors">
                        <MessageCircle size={14} />
                    </div>
                    <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">WeChat</div>
                        <div className="text-xs font-semibold">{formData.wechat || '未填写'}</div>
                    </div>
                </div>
            </div>
            
            {/* Tech ID Footer */}
            <div className="mt-auto pt-8 pb-2 w-full relative group/id cursor-pointer" onClick={onChangePassword}>
                <div className="flex flex-col items-center justify-center gap-1 transition-all duration-300 group-hover/id:opacity-0 group-hover/id:scale-95">
                    <div className="flex items-center gap-2 text-[10px] text-slate-300 font-mono tracking-widest">
                        <span>ID:{currentUser.userId}</span>
                        <span className="text-slate-200">/</span>
                        <span className="uppercase truncate max-w-[80px]">{currentUser.username}</span>
                    </div>
                    <div className="w-12 h-0.5 bg-slate-100 rounded-full"></div>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/id:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/id:translate-y-0">
                    <div className="bg-white border border-slate-200 shadow-sm text-slate-600 hover:text-violet-600 hover:border-violet-200 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-colors">
                        <KeyRound size={12}/>
                        <span>修改密码</span>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};

export default ProfileSidebar;
