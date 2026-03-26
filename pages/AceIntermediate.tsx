import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cpu, ArrowRight, Zap, Activity, Terminal, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { authService } from '../services/authService';

export default function AceIntermediate() {
  const navigate = useNavigate();

  const handleLaunchSystem = () => {
    const user = authService.getCurrentUser();
    const isTokenValid = authService.checkTokenValidity();

    if (!user || !isTokenValid) {
      window.dispatchEvent(new CustomEvent('xer-toast', {
        detail: {
          type: 'error',
          title: 'SYSTEM NOTIFICATION',
          message: '请先登录！'
        }
      }));
      window.dispatchEvent(new Event('xer-auth-expired'));
      setTimeout(() => {
        navigate('/');
      }, 1500);
      return;
    }

    // Check for specific permission or admin wildcard
    const hasPermission = user?.permissions?.includes('studio:evolutionEngine') || user?.permissions?.includes('*:*:*');

    if (hasPermission) {
      window.open('/evolutionai.html', '_blank');
    } else {
      window.dispatchEvent(new CustomEvent('xer-toast', {
        detail: {
          type: 'error',
          title: 'PERMISSION DENIED',
          message: '暂无权限，请申请开通权限!'
        }
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button 
            onClick={() => navigate('/#capabilities')}
            className="flex items-center text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group"
          >
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">系统核心能力</span>
          </button>
        </div>
      </div>

      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl mb-6 text-blue-600 dark:text-blue-400">
              <Cpu size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
              ACE 动态工程体验中心
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              深入体验 Agentic Context Engineering 的核心能力，<br className="hidden sm:block" />
              从全链路交互到指标增强引擎，感受专家级 AI 的精准度。
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          
          {/* Card 1: Full-link Interactive Experience */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden hover:shadow-2xl hover:border-blue-500/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <Activity size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                全链路交互体验
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow">
                以第一视角体验 ACE 如何在复杂文档中进行上下文编排、Edge Case 识别与动态注入，还原真实的 AI 思考过程。
              </p>
              <Link 
                to="/capabilities/ace-full-link"
                className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 flex items-center justify-center group/btn"
              >
                开始体验 <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Experience ACE Metric Enhancement Engine */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                体验 ACE 指标增强引擎
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow">
                针对金融、法律等高精度场景，体验 ACE 如何通过三段式指标描述与逻辑增强，实现指标提取准确率的指数级跃升。
              </p>
              <Link to="/capabilities/ace-metric-enhancement" className="w-full py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 transition-all duration-300 flex items-center justify-center group/btn">
                立即试用 <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Card 3: Launch System */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group relative bg-slate-900 dark:bg-slate-800 rounded-3xl border border-slate-800 dark:border-slate-700 shadow-xl overflow-hidden hover:shadow-2xl hover:border-violet-500/50 transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 mb-6">
                <Terminal size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Launch ACE 指标引擎
              </h3>
              <p className="text-slate-300 mb-8 flex-grow">
                进入生产环境的 ACE 指标引擎系统。配置规则、管理 Edge Case 库，并实时监控指标提取的精度表现。
              </p>
              <button onClick={handleLaunchSystem} className="w-full py-3 px-4 bg-violet-600 text-white rounded-xl font-bold hover:bg-violet-500 transition-all duration-300 flex items-center justify-center group/btn shadow-lg shadow-violet-600/20">
                进入系统 <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
