import React from 'react';
import { X, Mail, MapPin, QrCode } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-enter-up transform transition-all">
        <style>{`
          @keyframes slideUpFadeModal {
            from { opacity: 0; transform: translateY(20px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
          .animate-enter-up {
            animation: slideUpFadeModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}</style>

        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-blue-600 p-6 text-white flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold tracking-tight">联系我们</h3>
            <p className="text-blue-100 text-xs mt-1">随时与我们的专家团队沟通</p>
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/20 p-1.5 rounded-full transition-colors focus:outline-none"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          
          {/* Email */}
          <div className="flex items-start space-x-4">
            <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl flex-shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">商务合作邮箱</h4>
              <p className="text-slate-600 text-sm mt-0.5 select-all">contact@wenshidt.com</p>
            </div>
          </div>

          {/* Addresses */}
          <div className="space-y-4 pt-2">
             <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">上海总部</h4>
                  <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                    上海市徐汇区西岸人工智能中心 A 栋 12 层
                  </p>
                </div>
             </div>
             <div className="flex items-start space-x-4">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">重庆研发中心</h4>
                  <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">
                    重庆市两江新区互联网产业园 11 栋
                  </p>
                </div>
             </div>
          </div>

          {/* WeChat QR */}
          <div className="bg-slate-50/80 rounded-2xl p-5 flex flex-col items-center justify-center border border-slate-100 mt-2">
             <div className="w-36 h-36 bg-white border border-slate-200 p-3 rounded-xl mb-3 shadow-sm flex items-center justify-center">
                {/* Simulated QR Code Pattern */}
                <div className="w-full h-full relative overflow-hidden">
                    <QrCode className="w-full h-full text-slate-800" strokeWidth={1.5} />
                    {/* Decorative bits to make it look more like a real QR */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded">
                        <div className="w-6 h-6 bg-violet-600 rounded-md flex items-center justify-center text-white text-[10px] font-bold">Xer</div>
                    </div>
                </div>
             </div>
             <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">扫描二维码添加企业微信</p>
             <p className="text-[10px] text-slate-400 mt-1">获取产品白皮书与 1 对 1 咨询</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactModal;