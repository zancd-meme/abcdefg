
import React, { useState } from 'react';
import { X, Lock, KeyRound, Check, Loader2, AlertCircle } from 'lucide-react';
import { authService } from '../services/authService';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    password: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.password || !formData.newPassword || !formData.confirmPassword) {
      setError("请填写所有必填字段");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("两次输入的新密码不一致");
      return;
    }

    if (formData.newPassword.length < 6) {
      setError("新密码长度不能少于6位");
      return;
    }

    setIsLoading(true);

    try {
      const res = await authService.changePassword({
        oldPassword: formData.password,
        newPassword: formData.newPassword,
        reNewPassword: formData.confirmPassword
      });

      if (res.code === 20000) {
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setFormData({ password: '', newPassword: '', confirmPassword: '' });
        }, 1500);
      } else {
        setError(res.message || "修改失败，请检查旧密码是否正确");
      }
    } catch (err: any) {
      setError(err.message || "网络请求失败，请稍后重试");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900 flex items-center">
            <KeyRound size={18} className="mr-2 text-violet-600"/>
            修改密码
          </h3>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-emerald-600 animate-in fade-in zoom-in">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                <Check size={24} />
              </div>
              <span className="font-bold">密码修改成功</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {error && (
                <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg flex items-start">
                  <AlertCircle size={14} className="mr-2 mt-0.5 flex-shrink-0"/>
                  {error}
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">当前密码</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-3 text-slate-400"/>
                  <input 
                    type="password"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
                    placeholder="请输入旧密码"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">新密码</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-3 text-slate-400"/>
                  <input 
                    type="password"
                    value={formData.newPassword}
                    onChange={e => setFormData({...formData, newPassword: e.target.value})}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
                    placeholder="请输入新密码"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">确认新密码</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-3 text-slate-400"/>
                  <input 
                    type="password"
                    value={formData.confirmPassword}
                    onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-all"
                    placeholder="请再次输入新密码"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-slate-900 text-white py-2.5 rounded-lg text-sm font-bold hover:bg-slate-800 transition-all flex items-center justify-center shadow-lg shadow-slate-900/10"
                >
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : '确认修改'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
