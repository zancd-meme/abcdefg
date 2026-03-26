import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cpu, Layers, Target, ArrowRight, CheckCircle2, Terminal, Activity, Box, Lock, Zap, Search, Database, Tag, FileText, Leaf, Newspaper, Scale } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '../services/authService';

export default function Capabilities() {
  const [activeTab, setActiveTab] = useState('tai');

  const handleNavigation = (e: React.MouseEvent, link: string, id: string) => {
    if (id === 'tai') {
      e.preventDefault();
      const user = authService.getCurrentUser();
      const hasPermission = user?.permissions?.includes('studio:TAIscoring') || user?.permissions?.includes('*:*:*');
      
      if (hasPermission) {
        window.open('/tai.html', '_blank');
      } else {
        window.dispatchEvent(new CustomEvent('xer-toast', {
          detail: {
            type: 'error',
            title: 'SYSTEM NOTIFICATION',
            message: '暂无权限，请申请试用'
          }
        }));
      }
    } else if (id === 'precision') {
      e.preventDefault();
      const user = authService.getCurrentUser();
      const hasPermission = user?.permissions?.includes('studio:accuracy') || user?.permissions?.includes('*:*:*');
      
      if (hasPermission) {
        window.open('/accuracy.html', '_blank');
      } else {
        window.dispatchEvent(new CustomEvent('xer-toast', {
          detail: {
            type: 'error',
            title: 'SYSTEM NOTIFICATION',
            message: '暂无权限，请申请试用'
          }
        }));
      }
    }
  };

  const capabilities = [
    {
      id: 'tai',
      title: 'TAI 可信协议',
      subtitle: 'Trustworthy AI Protocol',
      icon: ShieldCheck,
      link: '/systems/tai',
      colorStyles: {
        activeBg: 'bg-violet-50 dark:bg-violet-900/20',
        activeText: 'text-violet-600 dark:text-violet-400',
        subtitleText: 'text-violet-600 dark:text-violet-400',
        border: 'border-violet-500/20 dark:border-violet-500/40',
        bar: 'bg-violet-500',
        icon: 'text-violet-500',
        button: 'text-violet-600 dark:text-violet-400'
      },
      desc: '为企业构建无幻觉、可追溯、专家级的非结构化数据中台。',
      features: ['100% 来源溯源', '逻辑可解释', '专家级复核'],
      visual: (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent rounded-3xl"></div>
          {/* Animated Document Verification UI */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden relative z-10"
          >
            {/* Scanning Line */}
            <motion.div 
              className="absolute left-0 right-0 h-0.5 bg-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.6)] z-20"
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />

            <div className="h-8 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="mt-1 p-1 bg-emerald-100 dark:bg-emerald-900/30 rounded-full"
                >
                  <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />
                </motion.div>
                <div className="space-y-2 w-full">
                  <motion.div 
                    initial={{ width: '40%' }}
                    animate={{ width: '60%' }}
                    transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                    className="h-2 bg-slate-200 dark:bg-slate-700 rounded"
                  />
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                  <div className="h-2 w-5/6 bg-slate-100 dark:bg-slate-800 rounded"></div>
                </div>
              </div>
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg border border-violet-100 dark:border-violet-800"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-violet-600 dark:text-violet-400">EVIDENCE_LINKED</span>
                  <span className="text-[10px] font-mono text-slate-400">Page 42, Row 3</span>
                </div>
                <div className="h-1.5 w-full bg-violet-200 dark:bg-violet-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-violet-500"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 'ace',
      title: 'ACE 动态工程',
      subtitle: 'Agentic Context Engineering',
      icon: Cpu,
      link: '/capabilities/ace-experience',
      colorStyles: {
        activeBg: 'bg-blue-50 dark:bg-blue-900/20',
        activeText: 'text-blue-600 dark:text-blue-400',
        subtitleText: 'text-blue-600 dark:text-blue-400',
        border: 'border-blue-500/20 dark:border-blue-500/40',
        bar: 'bg-blue-500',
        icon: 'text-blue-500',
        button: 'text-blue-600 dark:text-blue-400'
      },
      desc: '面向 Agent 的动态上下文编排引擎，解决大模型落地中的精度上限问题。',
      features: ['三段式指标描述', 'Edge Case 动态注入', '精度持续爬坡'],
      visual: (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-3xl"></div>
          {/* Animated Terminal UI */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-md bg-slate-900 rounded-xl shadow-2xl border border-slate-800 overflow-hidden relative z-10 font-mono text-xs"
          >
            <div className="h-8 bg-slate-800 flex items-center px-4 justify-between">
              <span className="text-slate-400">ace_engine — zsh</span>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                <div className="w-2 h-2 rounded-full bg-slate-600"></div>
              </div>
            </div>
            <div className="p-4 text-slate-300 space-y-2">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex gap-2"
              >
                <span className="text-blue-400">➜</span>
                <span>inject_context --target="ROE"</span>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-slate-500"
              >
                Analyzing document structure...
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-emerald-400"
              >
                ✔ Table detected (Page 12)
              </motion.div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-amber-400"
              >
                ⚠ Edge Case: "Weighted Average"
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 1.6 }}
                className="pl-4 border-l-2 border-blue-500/30 text-blue-300 overflow-hidden"
              >
                Injecting Rule #402: <br/>
                "If 'Weighted' appears, prioritize Table 4-2 over Table 1-1."
              </motion.div>
              <div className="flex gap-2">
                <span className="text-blue-400">➜</span>
                <motion.span 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-4 bg-slate-500 block"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 'modular',
      title: '模组化架构',
      subtitle: 'Modular Architecture',
      icon: Layers,
      link: '/tools/modules',
      colorStyles: {
        activeBg: 'bg-emerald-50 dark:bg-emerald-900/20',
        activeText: 'text-emerald-600 dark:text-emerald-400',
        subtitleText: 'text-emerald-600 dark:text-emerald-400',
        border: 'border-emerald-500/20 dark:border-emerald-500/40',
        bar: 'bg-emerald-500',
        icon: 'text-emerald-500',
        button: 'text-emerald-600 dark:text-emerald-400'
      },
      desc: '高度解耦的原子能力模组，像搭积木一样构建专属 AI 生产线。',
      features: ['原子化能力', '场景自由拼装', '开箱即用'],
      visual: (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-3xl"></div>
          {/* Animated Modular Blocks */}
          <div className="grid grid-cols-2 gap-4 relative z-10">
            {[
              { icon: Search, label: 'OCR 解析', color: 'emerald' },
              { icon: Box, label: '实体抽取', color: 'blue' },
              { icon: Zap, label: '逻辑校验', color: 'violet' },
              { icon: Activity, label: '人工回流', color: 'rose' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-3 cursor-default"
              >
                <div className={`w-8 h-8 rounded bg-${item.color}-100 dark:bg-${item.color}-900/50 flex items-center justify-center text-${item.color}-600 dark:text-${item.color}-400`}>
                  <item.icon size={16} />
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'precision',
      title: '超高精度的数据处理能力',
      subtitle: 'Precision Tracking',
      icon: Target,
      link: '/systems/precision',
      colorStyles: {
        activeBg: 'bg-rose-50 dark:bg-rose-900/20',
        activeText: 'text-rose-600 dark:text-rose-400',
        subtitleText: 'text-rose-600 dark:text-rose-400',
        border: 'border-rose-500/20 dark:border-rose-500/40',
        bar: 'bg-rose-500',
        icon: 'text-rose-500',
        button: 'text-rose-600 dark:text-rose-400'
      },
      desc: '全链路精度监控系统，让非结构化数据处理可度量、可优化、可控。',
      features: ['实时精度看板', '波动归因分析', 'Bad Case 挖掘'],
      visual: (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent rounded-3xl"></div>
          {/* Animated Chart UI */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 relative z-10"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-rose-500" />
                <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Accuracy Monitor</span>
              </div>
              <motion.span 
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-xs font-mono text-emerald-500 flex items-center gap-1"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Live
              </motion.span>
            </div>
            <div className="space-y-5">
              {[
                { label: 'Financial Data', val: '99.85%', w: '99.85%' },
                { label: 'Legal Clauses', val: '98.92%', w: '98.92%' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-600 dark:text-slate-300">{item.label}</span>
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.2 }}
                      className="font-mono font-bold text-slate-900 dark:text-white"
                    >
                      {item.val}
                    </motion.span>
                  </div>
                  <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: item.w }}
                      transition={{ duration: 1.5, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="h-full bg-rose-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 'knowledge',
      title: 'Xer 行业知识库',
      subtitle: 'Industry Knowledge Base',
      icon: Database,
      link: '/systems/knowledge',
      colorStyles: {
        activeBg: 'bg-indigo-50 dark:bg-indigo-900/20',
        activeText: 'text-indigo-600 dark:text-indigo-400',
        subtitleText: 'text-indigo-600 dark:text-indigo-400',
        border: 'border-indigo-500/20 dark:border-indigo-500/40',
        bar: 'bg-indigo-500',
        icon: 'text-indigo-500',
        button: 'text-indigo-600 dark:text-indigo-400'
      },
      desc: '开箱即用。已收录超过 50+ 垂直领域的专家级指标体系与标签库，直接赋能业务落地。',
      features: ['50+ 垂直领域', '专家级指标体系', '开箱即用'],
      visual: (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-6">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent rounded-3xl"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 w-full max-w-2xl">
            {/* Animated Data Extraction Card */}
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-5 flex flex-col gap-4"
            >
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                        <Database size={20} />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">数据提取知识体系</h4>
                        <p className="text-[10px] font-mono text-slate-500 uppercase">Data Extraction</p>
                    </div>
                </div>
                <div className="space-y-3">
                    {/* Staggered Tags */}
                    {[
                      { icon: FileText, label: '合同审核场景', tags: ['招采合同', '资产管理', '信托合同'] },
                      { icon: Leaf, label: 'ESG 指标场景', tags: ['德勤 ESG', '证券行业'] }
                    ].map((group, i) => (
                      <div key={i}>
                          <div className="text-[10px] font-bold text-slate-400 mb-1.5 flex items-center gap-1">
                            <group.icon size={10}/> {group.label}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                              {group.tags.map((tag, j) => (
                                <motion.span 
                                  key={j}
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ delay: 0.3 + i * 0.2 + j * 0.1 }}
                                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]"
                                >
                                  {tag}
                                </motion.span>
                              ))}
                          </div>
                      </div>
                    ))}
                </div>
            </motion.div>

            {/* Animated Label Tagging Card */}
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-5 flex flex-col gap-4"
            >
                <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="p-2 bg-purple-50 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                        <Tag size={20} />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">标签标注知识体系</h4>
                        <p className="text-[10px] font-mono text-slate-500 uppercase">Label Tagging</p>
                    </div>
                </div>
                <div className="space-y-3">
                    {[
                      { icon: Newspaper, label: '新闻/公告分析', tags: ['信用分析', 'IPO 风险'] },
                      { icon: Scale, label: '政策分析场景', tags: ['行业景气度', '信贷政策'] }
                    ].map((group, i) => (
                      <div key={i}>
                          <div className="text-[10px] font-bold text-slate-400 mb-1.5 flex items-center gap-1">
                            <group.icon size={10}/> {group.label}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                              {group.tags.map((tag, j) => (
                                <motion.span 
                                  key={j}
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ delay: 0.5 + i * 0.2 + j * 0.1 }}
                                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]"
                                >
                                  {tag}
                                </motion.span>
                              ))}
                          </div>
                      </div>
                    ))}
                </div>
            </motion.div>
          </div>
        </div>
      )
    }
  ];

  const activeData = capabilities.find(c => c.id === activeTab) || capabilities[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
            核心技术壁垒
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            基于 TAI 可信协议与 ACE 动态上下文工程，<br className="hidden sm:block" />
            打造无幻觉、专家级、可规模化的企业级 AI 数据中台。
          </p>
        </div>

        {/* Interactive Feature Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 min-h-[600px]">
          
          {/* Left: Navigation Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {capabilities.map((cap) => (
              <button
                key={cap.id}
                onClick={() => setActiveTab(cap.id)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 group relative overflow-hidden ${
                  activeTab === cap.id
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 shadow-lg scale-[1.02]'
                    : 'bg-transparent border-transparent hover:bg-slate-100 dark:hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`p-2.5 rounded-lg transition-colors ${
                    activeTab === cap.id 
                      ? cap.colorStyles.activeBg + ' ' + cap.colorStyles.activeText
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                  }`}>
                    <cap.icon size={24} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg transition-colors ${
                      activeTab === cap.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}>
                      {cap.title}
                    </h3>
                    <p className={`text-xs font-mono uppercase tracking-wider mt-0.5 transition-colors ${
                      activeTab === cap.id ? cap.colorStyles.subtitleText : 'text-slate-400 dark:text-slate-500'
                    }`}>
                      {cap.subtitle}
                    </p>
                  </div>
                  {activeTab === cap.id && (
                    <motion.div 
                      layoutId="active-arrow"
                      className="ml-auto text-slate-900 dark:text-white"
                    >
                      <ArrowRight size={20} />
                    </motion.div>
                  )}
                </div>
                {activeTab === cap.id && (
                  <motion.div
                    layoutId="active-border"
                    className={`absolute inset-0 border-2 rounded-xl pointer-events-none ${cap.colorStyles.border}`}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right: Content Display */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full flex flex-col"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col h-full">
                  
                  {/* Visual Area (Top/Left) */}
                  <div className="flex-grow bg-slate-50 dark:bg-slate-950/50 relative overflow-hidden min-h-[300px]">
                    {activeData.visual}
                  </div>

                  {/* Text Area (Bottom) */}
                  <div className="p-8 md:p-10 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 relative z-20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-2 h-8 rounded-full ${activeData.colorStyles.bar}`}></div>
                      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                        {activeData.title}
                      </h2>
                    </div>
                    
                    <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                      {activeData.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {activeData.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 px-4 py-3 rounded-lg border border-slate-100 dark:border-slate-700/50">
                          <CheckCircle2 size={16} className={`${activeData.colorStyles.icon} flex-shrink-0`} />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                      <Link 
                        to={activeData.link} 
                        onClick={(e) => handleNavigation(e, activeData.link, activeData.id)}
                        className={`inline-flex items-center text-sm font-bold hover:underline ${activeData.colorStyles.button}`}
                      >
                        深入了解技术细节 <ArrowRight size={16} className="ml-1" />
                      </Link>
                    </div>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
