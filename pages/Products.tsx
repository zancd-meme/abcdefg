import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { productsData } from '../src/data/productsData';
import { ArrowRight, Box, Database, Wrench, PlayCircle, X, Lock, CheckCircle2 } from 'lucide-react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { authService } from '../services/authService';

export default function Products() {
  const [activeTab, setActiveTab] = useState('系统产品');
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Force re-render on login/logout to update permission UI
  const [currentUser, setCurrentUser] = useState(authService.getCurrentUser());

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.substring(1));
      
      // Check if hash matches a product
      const product = productsData.find(p => p.short_name === id);
      if (product) {
        setActiveTab(product.category);
        // Wait for render then scroll
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            // Calculate position to center the element vertically
            const y = element.getBoundingClientRect().top + window.scrollY - (window.innerHeight / 2) + (element.clientHeight / 2);
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 300);
        return;
      }

      // Check if hash matches a category
      const tabs = ['系统产品', '数据产品', '模组工具'];
      if (tabs.includes(id)) {
        setActiveTab(id);
        // Scroll to top of container
        setTimeout(() => {
            if (containerRef.current) {
                const y = containerRef.current.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        }, 100);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const handleTabChange = (e: CustomEvent) => {
      if (e.detail && typeof e.detail === 'string') {
        setActiveTab(e.detail);
      }
    };

    // Simple polling for user change (or better, use a custom event)
    const interval = setInterval(() => {
        const user = authService.getCurrentUser();
        if (JSON.stringify(user) !== JSON.stringify(currentUser)) {
            setCurrentUser(user);
        }
    }, 1000);

    window.addEventListener('changeProductTab', handleTabChange as EventListener);
    return () => {
      window.removeEventListener('changeProductTab', handleTabChange as EventListener);
      clearInterval(interval);
    };
  }, [currentUser]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const tabs = ['系统产品', '数据产品', '模组工具'];
  const filteredProducts = productsData.filter(p => p.category === activeTab);

  const getIcon = (category: string) => {
    switch(category) {
      case '系统产品': return <Box size={18} className="mr-2" />;
      case '数据产品': return <Database size={18} className="mr-2" />;
      case '模组工具': return <Wrench size={18} className="mr-2" />;
      default: return null;
    }
  };

  const checkPermission = (permissionKey?: string) => {
    if (!permissionKey) return true;
    if (!currentUser) return false;
    return currentUser.permissions?.includes(permissionKey);
  };

  const handleProductClick = (cta: { label: string, route: string }, permissionKey?: string) => {
    const disabledProducts = [
      'product:xDe',
      'product:xDL',
      'product:AIOCR',
      'product:xDoc',
      'product:QuantNova',
      'product:xSCMD'
    ];

    if (permissionKey && disabledProducts.includes(permissionKey)) {
      window.dispatchEvent(new CustomEvent('xer-toast', {
        detail: {
          type: 'warning',
          title: 'SYSTEM NOTIFICATION',
          message: '系统正在建设中，敬请期待！'
        }
      }));
      return;
    }

    const protectedLabels = ['进入 Demo', '查看数据目录', '查看模组能力', '进入工具 Demo'];
    
    if (protectedLabels.includes(cta.label)) {
      const user = authService.getCurrentUser();
      
      if (!user) {
        window.dispatchEvent(new CustomEvent('xer-toast', {
          detail: {
            type: 'error',
            title: 'SYSTEM NOTIFICATION',
            message: '请先登录！'
          }
        }));
        return;
      }

      if (permissionKey) {
          const hasPermission = user.permissions?.includes(permissionKey);
          if (!hasPermission) {
              window.dispatchEvent(new CustomEvent('xer-toast', {
                detail: {
                  type: 'error',
                  title: 'SYSTEM NOTIFICATION',
                  message: '暂无权限，请申请开通权限!'
                }
              }));
              return;
          }
      }
    }
    if (cta.route.endsWith('.html')) {
      window.open(cta.route, '_blank');
      return;
    }
    navigate(cta.route);
  };

  return (
    <div className="bg-slate-50 dark:bg-[#0B0F19] min-h-screen pt-24 pb-32 relative overflow-hidden transition-colors duration-500" ref={containerRef}>
      
      {/* --- New Dynamic Background: Digital Horizon --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* 1. Moving Grid Perspective */}
        <div className="absolute inset-0 opacity-[0.08] dark:opacity-[0.15]"
             style={{
               backgroundImage: `linear-gradient(to right, ${activeTab === '系统产品' ? '#7c3aed' : activeTab === '数据产品' ? '#2563eb' : '#059669'} 1px, transparent 1px),
                                 linear-gradient(to bottom, ${activeTab === '系统产品' ? '#7c3aed' : activeTab === '数据产品' ? '#2563eb' : '#059669'} 1px, transparent 1px)`,
               backgroundSize: '60px 60px',
               transform: 'perspective(500px) rotateX(60deg) translateY(-100px) scale(2)',
               transformOrigin: 'top center',
               maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 100%)',
               animation: 'gridMove 20s linear infinite'
             }}
        />
        
        {/* 2. Floating Particles / Data Points */}
        <div className="absolute inset-0">
           {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute rounded-full ${activeTab === '系统产品' ? 'bg-violet-500' : activeTab === '数据产品' ? 'bg-blue-500' : 'bg-emerald-500'}`}
                initial={{ 
                  x: Math.random() * 100 + '%', 
                  y: Math.random() * 100 + '%', 
                  opacity: 0,
                  scale: 0 
                }}
                animate={{ 
                  y: [null, Math.random() * -100],
                  opacity: [0, 0.4, 0],
                  scale: [0, Math.random() * 1.5 + 0.5, 0]
                }}
                transition={{ 
                  duration: Math.random() * 5 + 5, 
                  repeat: Infinity, 
                  ease: "linear",
                  delay: Math.random() * 5
                }}
                style={{
                  width: Math.random() * 4 + 2 + 'px',
                  height: Math.random() * 4 + 2 + 'px',
                }}
              />
           ))}
        </div>

        {/* 3. Ambient Glow Orbs */}
        <div className={`absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 mix-blend-screen transition-colors duration-1000
          ${activeTab === '系统产品' ? 'bg-violet-600' : activeTab === '数据产品' ? 'bg-blue-600' : 'bg-emerald-600'}`} 
        />
        <div className={`absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 mix-blend-screen transition-colors duration-1000
          ${activeTab === '系统产品' ? 'bg-fuchsia-600' : activeTab === '数据产品' ? 'bg-cyan-600' : 'bg-teal-600'}`} 
        />
      </div>

      <style>{`
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 0 60px; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 mb-6 border border-violet-200 dark:border-violet-700/50"
          >
            <Box size={14} className="mr-2" /> 核心产品矩阵
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900 dark:text-white"
          >
            重塑智能生产力
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            探索 Xer 的全矩阵产品线，从底层数据到顶层应用，为您提供端到端的智能解决方案。
          </motion.p>
        </div>

        {/* Tabs - Sticky */}
        <div className="sticky top-24 z-50 flex justify-center mb-24">
          <div className="inline-flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-violet-600 text-white shadow-md' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {getIcon(tab)}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Continuous Line & Products */}
        <div className="relative">
          {/* The Continuous Line Background */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-800 transform md:-translate-x-1/2 rounded-full"></div>
          
          {/* The Animated Fill Line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500 via-fuchsia-500 to-indigo-500 transform md:-translate-x-1/2 rounded-full origin-top"
            style={{ scaleY }}
          ></motion.div>

          <div className="space-y-32">
            {filteredProducts.map((product, idx) => {
              const hasPermission = checkPermission(product.permissionKey);
              
              return (
              <div key={idx} id={product.short_name} className={`relative flex flex-col md:flex-row items-center gap-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Node Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-900 border-4 border-violet-500 shadow-[0_0_15px_rgba(124,58,237,0.4)] transform -translate-x-1/2 z-10"></div>

                {/* Left/Right Content: GIF Representation */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0">
                  <motion.div 
                    initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm"
                  >
                    {/* Placeholder for actual GIF */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900/50">
                      <div className="w-20 h-20 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                        <PlayCircle size={40} className="text-violet-600 dark:text-violet-400" />
                      </div>
                      <span className="text-slate-500 dark:text-slate-400 font-mono text-sm uppercase tracking-widest text-center px-4">
                        {product.short_name} Demo Animation
                      </span>
                    </div>
                    {/* Tech Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-transparent opacity-80"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div className="text-xs font-mono text-violet-700 dark:text-violet-300 bg-violet-100 dark:bg-violet-900/30 px-2 py-1 rounded border border-violet-200 dark:border-violet-700/50">
                        STATUS: ACTIVE
                      </div>
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse delay-75"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse delay-150"></div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Left/Right Content: Text Info */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="inline-block px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-md border border-slate-200 dark:border-slate-700 uppercase tracking-wider">
                        {product.tag}
                        </div>
                        
                        {/* Permission Status Badge */}
                        {currentUser && (
                            <div className={`px-2 py-1 rounded text-[10px] font-bold border flex items-center ${hasPermission ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                                {hasPermission ? <CheckCircle2 size={10} className="mr-1"/> : <Lock size={10} className="mr-1"/>}
                                {hasPermission ? '已授权' : '未授权'}
                            </div>
                        )}
                    </div>
                    
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
                      {product.product_name}
                    </h3>
                    
                    <div className="space-y-4 mb-8">
                      {product.intro_style.split('\n').map((line, i) => {
                        const [label, content] = line.split('：');
                        return (
                          <div key={i} className="bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <span className="block text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-1">{label}</span>
                            <span className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{content}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-4">
                      {product.ctas.map((cta, i) => (
                        <button
                          key={i}
                          onClick={() => handleProductClick(cta, product.permissionKey)}
                          className={`px-6 py-3 rounded-xl text-sm font-bold transition-all flex items-center ${
                            i === 0 
                              ? 'bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg' 
                              : 'bg-white dark:bg-transparent text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          {cta.label}
                          {i === 0 && <ArrowRight size={16} className="ml-2" />}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </div>

              </div>
            )})}
          </div>
        </div>

      </div>
    </div>
  );
}
