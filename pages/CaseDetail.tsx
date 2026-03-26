import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { casesData } from '../src/data/casesData';
import { ArrowLeft, AlertTriangle, CheckCircle2, ArrowRight, Lock, Rocket, ExternalLink, X } from 'lucide-react';
import { authService } from '../services/authService';
import { motion, AnimatePresence } from 'framer-motion';

export default function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState(authService.getCurrentUser());
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  
  useEffect(() => {
    window.scrollTo(0, 0);
    // Subscribe to auth changes if needed, or just check on mount
    const handleAuthChange = () => setUser(authService.getCurrentUser());
    window.addEventListener('storage', handleAuthChange); // Simple cross-tab sync
    
    // Also poll for auth changes like in Cases.tsx to be safe
    const interval = setInterval(() => {
        const currentUser = authService.getCurrentUser();
        if (JSON.stringify(currentUser) !== JSON.stringify(user)) {
            setUser(currentUser);
        }
    }, 1000);

    return () => {
        window.removeEventListener('storage', handleAuthChange);
        clearInterval(interval);
    };
  }, [user]);

  // Toast Timer
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const caseItem = casesData.find(c => c.case_id === id);

  // Check dynamic permission
  const hasPermission = user && caseItem?.permissionKey 
      ? user.permissions?.includes(caseItem.permissionKey)
      : false;

  if (!caseItem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">案例未找到</h2>
        <button onClick={() => navigate('/#cases')} className="text-violet-600 hover:underline">
          返回案例列表
        </button>
      </div>
    );
  }

  const handleLaunchSystem = () => {
    if (!user) {
      setToastMessage("请先登录！");
      setShowToast(true);
      return;
    }
    
    if (hasPermission) {
      // In a real app, this would redirect to the actual system URL
      if (caseItem.demo_url) {
         setToastMessage(`正在启动系统演示: ${caseItem.case_name}`);
         setShowToast(true);
         // navigate(caseItem.demo_url); 
      } else {
         setToastMessage("演示系统正在维护中，请稍后重试。");
         setShowToast(true);
      }
    } else {
      setToastMessage("暂无权限，请申请开通权限");
      setShowToast(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/#cases')}
          className="flex items-center text-sm font-medium text-slate-500 hover:text-violet-600 mb-8 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          返回案例列表
        </button>

        {/* Header */}
        <div className="mb-12 relative">
          <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider">
            <span className="bg-slate-200 px-2 py-1 rounded">{caseItem.industry}</span>
            {caseItem.scenarios.map(s => (
              <span key={s} className="bg-slate-200 px-2 py-1 rounded">{s}</span>
            ))}
            <span className="bg-slate-200 px-2 py-1 rounded">{caseItem.type_tag}</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
                {caseItem.case_name}
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
                {caseItem.description}
              </p>
            </div>

            {/* Launch System Button Area */}
            <div className="flex-shrink-0 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 md:w-80">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">System Access</span>
                {hasPermission ? (
                   <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                     <CheckCircle2 size={12} className="mr-1" />
                     已授权
                   </span>
                ) : (
                   <span className="flex items-center text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
                     <Lock size={12} className="mr-1" />
                     未授权
                   </span>
                )}
              </div>
              
              <button 
                onClick={handleLaunchSystem}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${
                  hasPermission 
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500" 
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                {hasPermission ? (
                  <>
                    <Rocket size={20} className="mr-2" />
                    Launch System
                  </>
                ) : (
                  <>
                    <Lock size={20} className="mr-2" />
                    申请访问权限
                  </>
                )}
              </button>
              
              {!hasPermission && (
                <p className="text-xs text-slate-400 mt-3 text-center">
                  请联系商务团队开通演示账户权限
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Pain Points */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <AlertTriangle size={24} className="text-amber-500 mr-3" />
                场景痛点
              </h2>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <ul className="space-y-6">
                  {caseItem.pain_points.map((point, i) => (
                    <li key={i} className="flex items-start">
                      <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm mr-4 flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-slate-700 leading-relaxed">{point}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Solution & Products */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Solution Overview */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <CheckCircle2 size={24} className="text-emerald-500 mr-3" />
                解决方案
              </h2>
              <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
                <p className="text-lg leading-relaxed text-slate-200 mb-8">
                  {caseItem.solution.overview}
                </p>
                
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">核心能力拆解</h3>
                  {caseItem.solution.steps.map((step, i) => (
                    <div key={i} className="flex items-center bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                      <div className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center font-bold mr-4 flex-shrink-0">
                        {i + 1}
                      </div>
                      <span className="text-slate-200 font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Products Used */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <div className="w-1.5 h-6 bg-violet-500 rounded-full mr-3"></div>
                核心支撑产品
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {caseItem.products_used.map((prod, i) => {
                  const getProductLink = (prodName: string) => {
                    if (prodName.includes('xDE') || prodName.includes('xDe')) return '/#xDE';
                    if (prodName.includes('xDL')) return '/#xDL';
                    if (prodName.includes('RAS')) return '/#RAS';
                    if (prodName.includes('OCR')) return '/#AI OCR';
                    if (prodName.includes('xDoc') || prodName.includes('Xer Doc')) return '/#xDoc';
                    if (prodName.includes('QuantNova')) return '/#QuantNova';
                    if (prodName.includes('产业链')) return '/#产业链图谱';
                    if (prodName.includes('TAI')) return '/#系统产品'; // TAI isn't a direct product card, scroll to system products
                    if (prodName.includes('初筛')) return '/#系统产品';
                    if (prodName.includes('模组')) return '/#三层模组';
                    return '/#products';
                  };
                  
                  return (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col h-full hover:shadow-md transition-shadow">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{prod}</h3>
                    <p className="text-sm text-slate-500 mb-6 flex-grow">
                      为该场景提供关键技术支撑。
                    </p>
                    <button 
                      onClick={() => navigate(getProductLink(prod))}
                      className="w-full py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center bg-slate-50 text-slate-600 hover:bg-violet-50 hover:text-violet-600"
                    >
                      查看产品
                      <ArrowRight size={14} className="ml-2" />
                    </button>
                  </div>
                )})}
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%', scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
            exit={{ opacity: 0, y: -20, x: '-50%', scale: 0.9 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-24 left-1/2 z-[200]"
          >
            <div className="backdrop-blur-md text-white pl-3 pr-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3 border border-white/10 bg-red-900/90">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-red-500">
                 <X size={16}/>
              </div>
              <div className="flex flex-col">
                 <span className="text-[9px] font-bold text-white/50 uppercase tracking-wider mb-0.5">SYSTEM NOTIFICATION</span>
                 <span className="text-sm font-medium">{toastMessage}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
