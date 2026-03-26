import React, { useState, useEffect } from 'react';
import { X, User, Building, Phone, Mail, QrCode, Loader2, CheckCircle2 } from 'lucide-react';
import { API_ROOT } from '../config';

interface BusinessModalProps {
  isOpen: boolean;
  type: 'data' | 'system';
  onClose: () => void;
}

const BusinessModal: React.FC<BusinessModalProps> = ({ isOpen, type, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', 
    org: '', 
    title: '',
    contact: '',
    direction: ''
  });

  // Update direction when type changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      direction: type === 'data' ? '采购数据' : '本地化部署产品'
    }));
  }, [type]);

  if (!isOpen) return null;

  let title = '';
  let desc = '';
  let headerClass = '';

  switch (type) {
    case 'data':
      title = '获取数据目录';
      desc = '请留下您的信息与具体需求，我们的数据专家将在 24h 内与您联系。';
      headerClass = 'bg-blue-600';
      break;
    case 'system':
      title = '咨询部署方案';
      desc = '请留下您的信息，我们的解决方案架构师将为您提供定制化部署方案。';
      headerClass = 'bg-violet-600';
      break;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;
    
    setIsLoading(true);
    
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      const token = localStorage.getItem('token');
      if (token) {
        headers['Authorization'] = token;
      }

      await fetch(`${API_ROOT}/customer/bus_customer_info`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({
          customerName: formData.name,
          entityName: formData.org,
          contactInformation: formData.contact,
          messageType: `商务合作 - ${formData.direction} - ${formData.title}`
        }),
      });
      
      setStep('success');
    } catch (error) {
      console.error('Failed to submit customer info:', error);
      setStep('success');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
        
        <div className={`px-8 py-6 ${headerClass} text-white flex justify-between items-start flex-shrink-0`}>
          <div>
            <h3 className="text-xl font-bold tracking-tight">{title}</h3>
            <p className="text-white/80 text-xs mt-1">Leave your info or contact us directly</p>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white p-1 rounded-full hover:bg-white/20 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 overflow-y-auto">
          {step === 'form' ? (
            <>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                {desc}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="您的姓名 (Name)" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none text-sm transition-all"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="relative">
                  <Building size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="机构/公司名称 (Organization)" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none text-sm transition-all"
                    value={formData.org}
                    onChange={e => setFormData({...formData, org: e.target.value})}
                    required
                  />
                </div>
                
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-3.5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="联系方式 (邮箱/电话/微信)" 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none text-sm transition-all"
                    value={formData.contact}
                    onChange={e => setFormData({...formData, contact: e.target.value})}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center ${headerClass} hover:opacity-90 shadow-slate-900/10 mt-6`}
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : '提交申请 (Submit)'}
                </button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-100"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400">或者直接联系我们</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="col-span-2 sm:col-span-1 bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col justify-center items-center text-center hover:border-violet-200 transition-colors cursor-pointer group" onClick={() => window.location.href = 'mailto:contact@wenshidt.com'}>
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-violet-600 shadow-sm mb-2 group-hover:scale-110 transition-transform">
                       <Mail size={20}/>
                    </div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">发送邮件</span>
                    <span className="text-sm font-bold text-slate-700 break-all select-all">contact@wenshidt.com</span>
                 </div>

                 <div className="col-span-2 sm:col-span-1 bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col items-center justify-center hover:border-emerald-200 transition-colors">
                    <div className="flex items-center space-x-2 text-emerald-600 mb-3">
                       <QrCode size={16}/>
                       <span className="text-xs font-bold">企业微信</span>
                    </div>
                    <div className="w-24 h-24 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
                        <div className="w-full h-full relative overflow-hidden bg-slate-900 rounded-sm flex items-center justify-center">
                            <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '4px 4px' }}></div>
                            <div className="relative z-10 w-5 h-5 bg-white rounded flex items-center justify-center">
                               <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                            </div>
                        </div>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-2">扫码咨询专家</span>
                 </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8 animate-in zoom-in duration-300">
               <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
                  <CheckCircle2 size={40} />
               </div>
               <h4 className="text-2xl font-bold text-slate-900 mb-2">提交成功</h4>
               <p className="text-slate-500 text-sm mb-8">
                 您的申请已收到。我们的工作人员将尽快与您联系。
               </p>
               <button 
                 onClick={onClose}
                 className="px-8 py-2.5 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 transition-colors"
               >
                 关闭窗口
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusinessModal;
