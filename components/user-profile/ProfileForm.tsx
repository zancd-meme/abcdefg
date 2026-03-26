
import React from 'react';
import { 
  Edit2, Save, Loader2, LayoutGrid, CheckCircle2, Lock, Wrench, Box, Database, Cpu, Briefcase 
} from 'lucide-react';
import { LoginResponseData } from '../../services/authService';
import { 
  WORKBENCH_LIST, 
  SYSTEM_PRODUCTS, 
  DATA_PRODUCTS, 
  MODULE_PRODUCTS, 
  CUSTOMER_CASES 
} from './constants';

interface ProfileFormProps {
  formData: Partial<LoginResponseData>;
  setFormData: (data: Partial<LoginResponseData>) => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  isSaving: boolean;
  isLoadingData: boolean;
  handleSaveProfile: () => void;
  handleGenderChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  currentUser: LoginResponseData;
  onOpenContact: () => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({
  formData,
  setFormData,
  isEditing,
  setIsEditing,
  isSaving,
  isLoadingData,
  handleSaveProfile,
  handleGenderChange,
  currentUser,
  onOpenContact
}) => {

  const hasPermission = (code: string) => {
      // Check actual permissions to ensure synchronization with WorkbenchSelector
      if (!currentUser.permissions && !currentUser.permissionList) return false;
      const list = currentUser.permissions || [];
      return list.includes(code);
  };

  const renderAuthItem = (item: { id: string, name: string, code: string }, iconColorClass: string, bgClass: string, borderClass: string) => {
      const isAuthorized = hasPermission(item.code);
      return (
          <div 
              key={item.id} 
              onClick={() => !isAuthorized && onOpenContact()}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                  isAuthorized 
                  ? `${bgClass} ${borderClass} ${iconColorClass.replace('text-', 'text-opacity-100 text-')}` 
                  : 'bg-slate-50 border-slate-100 text-slate-400 cursor-pointer hover:bg-slate-100 hover:border-slate-300 group/item'
              }`}
          >
              <div className="flex items-center">
                  <div className={`p-1.5 rounded-full mr-3 ${isAuthorized ? iconColorClass.replace('text-', 'bg-opacity-20 bg-') : 'bg-slate-200 text-slate-500'}`}>
                      {isAuthorized ? <CheckCircle2 size={14}/> : <Lock size={14}/>}
                  </div>
                  <span className={`font-medium text-sm ${isAuthorized ? 'text-slate-700' : ''}`}>{item.name}</span>
              </div>
              
              {!isAuthorized && (
                  <span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-400 group-hover/item:text-blue-500 group-hover/item:border-blue-200 transition-colors">
                      申请开通
                  </span>
              )}
          </div>
      );
  };

  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm h-full flex flex-col overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-100 flex-shrink-0">
            <h3 className="text-xl font-bold text-slate-900 flex items-center">
                <Edit2 size={20} className="mr-2 text-slate-400"/> 基本信息
            </h3>
            <button 
                onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                disabled={isSaving || isLoadingData}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm ${isEditing ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-500/30' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-slate-500/30'}`}
            >
                {isSaving ? <Loader2 size={16} className="animate-spin"/> : (isEditing ? <Save size={16}/> : <Edit2 size={16}/>)}
                <span>{isSaving ? '保存中...' : (isEditing ? '保存修改' : '编辑资料')}</span>
            </button>
        </div>

        {isLoadingData ? (
            <div className="flex justify-center py-20">
                <Loader2 className="animate-spin text-slate-300" size={40} />
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Form Fields */}
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">昵称 (Display Name)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.username || ''}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">真实姓名 (Real Name)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.realName || ''}
                    onChange={e => setFormData({...formData, realName: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">公司 (Organization)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.organization || ''}
                    onChange={e => setFormData({...formData, organization: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">职位 (Position)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.position || ''}
                    onChange={e => setFormData({...formData, position: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>

                <div className="md:col-span-2 border-t border-slate-100 my-2"></div>

                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">邮箱 (Email)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.email || ''}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">手机号 (Phone)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.phone || ''}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">微信 (WeChat)</label>
                <input 
                    type="text" 
                    disabled={!isEditing}
                    value={formData.wechat || ''}
                    onChange={e => setFormData({...formData, wechat: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                />
                </div>
                <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">性别 (Gender)</label>
                <select 
                    disabled={!isEditing}
                    value={formData.gender || 0}
                    onChange={handleGenderChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed appearance-none"
                >
                    <option value={0}>保密 (Secret)</option>
                    <option value={1}>男 (Male)</option>
                    <option value={2}>女 (Female)</option>
                    <option value={3}>萝卜纸巾（Zhenbang！）</option>
                    <option value={4}>芭娜娜（Banana）</option>
                    <option value={5}>趴趴鸭（Papaya）</option>
                    <option value={6}>肯德基全家桶（KFC Family Bucket）</option>
                    <option value={7}>德克士脆皮炸鸡（Dicos Fried Chicken）</option>
                    <option value={8}>瑞幸咖啡（Luckin Coffee）</option>
                    <option value={9}>垃圾之王 (Trash King)</option>
                    <option value={10}>今天是土豆 (I’m a potato today)</option>
                    <option value={11}>脑子离线 (Brain Offline)</option>
                    <option value={12}>随机生成 (Randomly Generated)</option>
                    <option value={13}>火鸡面 (Huoji Ramen)</option>
                    <option value={14}>鲨鱼嘟嘟 (Sharkdudududududududu)</option>
                </select>
                </div>
            </div>
        )}

        {/* --- Authorized Workbenches Section --- */}
        <div className="w-full mt-10 pt-8 border-t border-slate-100">
            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
                <LayoutGrid size={16} className="mr-2 text-violet-500"/> 
                已授权工作台权限 (Authorized Workbenches)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {WORKBENCH_LIST.map(wb => renderAuthItem(wb, 'text-emerald-600', 'bg-emerald-50/50', 'border-emerald-200'))}
            </div>

            {/* --- Product Authorization Section --- */}
            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
                <Wrench size={16} className="mr-2 text-blue-500"/> 
                产品授权 (Product Authorization)
            </h4>
            
            <div className="space-y-6 mb-8">
                {/* System Products */}
                <div>
                    <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2 ml-1">
                        <Box size={12}/> 系统产品 (System Products)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {SYSTEM_PRODUCTS.map(item => renderAuthItem(item, 'text-blue-600', 'bg-blue-50/50', 'border-blue-200'))}
                    </div>
                </div>

                {/* Data Products */}
                <div>
                    <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2 ml-1">
                        <Database size={12}/> 数据产品 (Data Products)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {DATA_PRODUCTS.map(item => renderAuthItem(item, 'text-cyan-600', 'bg-cyan-50/50', 'border-cyan-200'))}
                    </div>
                </div>

                {/* Module Products */}
                <div>
                    <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2 ml-1">
                        <Cpu size={12}/> 模组产品 (Module Products)
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {MODULE_PRODUCTS.map(item => renderAuthItem(item, 'text-purple-600', 'bg-purple-50/50', 'border-purple-200'))}
                    </div>
                </div>
            </div>

            {/* --- Customer Case Authorization Section --- */}
            <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center">
                <Briefcase size={16} className="mr-2 text-amber-500"/> 
                客户案例授权 (Customer Case Authorization)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {CUSTOMER_CASES.map(item => renderAuthItem(item, 'text-amber-600', 'bg-amber-50/50', 'border-amber-200'))}
            </div>

        </div>

    </div>
  );
};

export default ProfileForm;
