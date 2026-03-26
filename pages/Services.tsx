import React, { useState, useEffect } from 'react';
import { ArrowRight, Database, Box, Sparkles, Search, Loader2, CheckCircle2, AlertCircle, Briefcase, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { callQwenAI } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { productsData } from '../src/data/productsData';
import { casesData } from '../src/data/casesData';
import { Link } from 'react-router-dom';

// In-memory cache to preserve state during navigation (cleared on refresh)
const servicePageCache = {
  input: '',
  result: null as any
};

export default function Services() {
  const [input, setInput] = useState(servicePageCache.input);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(servicePageCache.result);
  const [error, setError] = useState('');

  // Update cache when state changes
  useEffect(() => {
    servicePageCache.input = input;
  }, [input]);

  useEffect(() => {
    servicePageCache.result = result;
  }, [result]);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const productContext = productsData.map(p => 
        `- ID: ${p.short_name}\n  Category: ${p.category}\n  Desc: ${p.value_proposition}\n  Features: ${p.features?.join(', ')}`
      ).join('\n\n');

      const casesContext = casesData.map(c => 
        `- Case ID: ${c.case_id}\n  Name: ${c.case_name}\n  Desc: ${c.description}\n  Pain Points: ${c.pain_points.join(', ')}`
      ).join('\n\n');

      const systemPrompt = `You are a Senior Solution Architect for Xer, an AI company specializing in unstructured data processing.`;

      const userPrompt = `
        User's Requirement:
        "${input}"

        Available Customer Cases:
        ${casesContext}

        Available Xer Products:
        ${productContext}

        Task:
        1. **Priority 1: Case Matching**
           - Check if the user's requirement is highly similar (conceptually or specifically) to any existing Customer Case.
           - If a high-similarity match is found, select that case.

        2. **Priority 2: Product Solution Design**
           - If NO similar case is found, analyze if Xer's products (Systems, Data, or Modules) can meet this requirement.
           - Design a solution by combining specific products.

        3. **Priority 3: Contact Sales**
           - If neither a case match nor a product solution is feasible, recommend contacting sales for customization.

        Output Format (JSON only):
        {
          "match_type": "case" | "solution" | "contact",
          "case_id": "case_id string if match_type is 'case', else null",
          "case_name": "Name of the matched case if match_type is 'case'",
          "analysis": "A professional explanation. If 'case', explain why it matches. If 'solution', explain the approach. If 'contact', explain why customization is needed.",
          "solution_steps": [
            "Step 1: ...",
            "Step 2: ..."
          ],
          "recommended_product_ids": ["Exact short_name from product list", ...]
        }
      `;

      const text = await callQwenAI(systemPrompt, userPrompt, true);
      
      if (text) {
        setResult(JSON.parse(text));
      } else {
        throw new Error("No response from AI");
      }

    } catch (err) {
      console.error("Analysis failed:", err);
      setError("智能分析暂时不可用，请稍后再试，或直接联系我们的解决方案专家。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* Hero / AI Analysis Section */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-slate-900 dark:bg-black">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-violet-600/20 rounded-full blur-[120px] opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono mb-6">
              <Sparkles size={14} />
              <span>AI Solution Architect</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
              智能需求解读
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              不确定需要什么产品？输入您的业务需求，<br className="hidden sm:block" />
              让 AI 为您匹配最佳案例或定制专属方案。
            </p>
          </div>

          {/* Input Area */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="例如：我们需要从大量的PDF研报中提取财务数据，并进行跨文档的对比分析..."
                className="flex-grow bg-transparent border-none text-white placeholder-slate-400 focus:ring-0 resize-none h-24 sm:h-auto p-4 text-lg"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAnalyze();
                  }
                }}
              />
              <button
                onClick={handleAnalyze}
                disabled={loading || !input.trim()}
                className="h-14 sm:h-auto px-8 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 min-w-[140px]"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
                <span>{loading ? '分析中...' : '生成方案'}</span>
              </button>
            </div>
          </div>

          {/* Analysis Result */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-5xl mx-auto"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                  
                  {/* Header Status */}
                  <div className={`p-6 border-b flex items-center gap-3
                    ${result.match_type === 'case' ? 'bg-blue-500/10 border-blue-500/20' : 
                      result.match_type === 'solution' ? 'bg-emerald-500/10 border-emerald-500/20' : 
                      'bg-amber-500/10 border-amber-500/20'}`}>
                    
                    {result.match_type === 'case' && <Briefcase className="text-blue-500" size={24} />}
                    {result.match_type === 'solution' && <CheckCircle2 className="text-emerald-500" size={24} />}
                    {result.match_type === 'contact' && <Phone className="text-amber-500" size={24} />}
                    
                    <span className={`font-bold 
                      ${result.match_type === 'case' ? 'text-blue-600 dark:text-blue-400' : 
                        result.match_type === 'solution' ? 'text-emerald-600 dark:text-emerald-400' : 
                        'text-amber-600 dark:text-amber-400'}`}>
                      {result.match_type === 'case' ? '找到相似的成功案例' : 
                       result.match_type === 'solution' ? '为您定制的产品组合方案' : 
                       '建议联系商务咨询定制服务'}
                    </span>
                  </div>

                  <div className="p-8 md:p-10">
                    
                    {/* Analysis Text */}
                    <div className="mb-10">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">
                        {result.match_type === 'case' ? '案例匹配分析' : '需求分析'}
                      </h3>
                      <div className="text-xl text-slate-800 dark:text-slate-200 leading-relaxed">
                        {(result.match_type === 'solution' || result.match_type === 'contact') && (
                          <p className="mb-4">
                            {result.match_type === 'solution' && "没有找到过往相似度较高的客户案例，Xer AI 为您设计了以下产品组合解决方案："}
                            {result.match_type === 'contact' && "没有找到过往相似度较高的客户案例，也无法通过现有标准产品组合完全满足。"}
                          </p>
                        )}
                        <ReactMarkdown 
                          components={{
                            strong: ({node, ...props}) => <span className="font-bold text-violet-600 dark:text-violet-400" {...props} />
                          }}
                        >
                          {result.analysis}
                        </ReactMarkdown>
                      </div>
                    </div>

                    {/* Case Match Result */}
                    {result.match_type === 'case' && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                          {result.case_name}
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 mb-6">
                          该案例的业务场景与您的需求高度契合。您可以查看详细的案例介绍，了解我们是如何帮助客户解决类似问题的。
                        </p>
                        <Link 
                          to={`/cases/${result.case_id}`}
                          className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors"
                        >
                          查看案例详情 <ArrowRight size={18} className="ml-2" />
                        </Link>
                      </div>
                    )}

                    {/* Solution Steps */}
                    {result.match_type === 'solution' && result.solution_steps && (
                      <div className="mb-12">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">建议实施路径</h3>
                        <div className="space-y-4">
                          {result.solution_steps.map((step: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-4">
                              <div className="w-6 h-6 rounded-full bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                                {idx + 1}
                              </div>
                              <p className="text-slate-600 dark:text-slate-300">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Recommended Products */}
                    {result.match_type === 'solution' && result.recommended_product_ids?.length > 0 && (
                      <div>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">推荐产品组合</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {productsData
                            .filter(p => result.recommended_product_ids.includes(p.short_name))
                            .map((product) => (
                              <Link 
                                key={product.short_name}
                                to={`/#${product.short_name}`}
                                className="group block bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:border-violet-500 transition-all hover:shadow-lg"
                              >
                                <div className="flex justify-between items-start mb-4">
                                  <span className="text-xs font-mono px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                    {product.category}
                                  </span>
                                  <ArrowRight size={18} className="text-slate-400 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
                                </div>
                                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-violet-500 transition-colors">
                                  {product.product_name}
                                </h4>
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                                  {product.value_proposition}
                                </p>
                              </Link>
                            ))
                          }
                        </div>
                      </div>
                    )}

                    {/* Contact Fallback */}
                    {result.match_type === 'contact' && (
                      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-2xl p-8 text-center">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                          您的需求较为特殊，建议进行定制化评估
                        </h3>
                        <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
                          我们的标准产品组合可能无法完全覆盖您的特定业务场景。Xer 拥有强大的定制开发能力，欢迎联系我们的解决方案专家进行深入探讨。
                        </p>
                        <Link 
                          to="/?intent=custom_solution#business"
                          className="inline-flex items-center px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-bold transition-colors"
                        >
                          联系商务专家 <ArrowRight size={18} className="ml-2" />
                        </Link>
                      </div>
                    )}

                  </div>
                </div>
              </motion.div>
            )}
            
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-3xl mx-auto text-center p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-500"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* Standard Services Section */}
      <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
            标准服务模式
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            除了定制化解决方案，您也可以直接选择以下标准服务
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Service 1: Data Purchase */}
          <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-violet-500/30 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Database size={32} />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">采购数据</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
              直接获取经过高精度处理的结构化行业数据。支持 API 接口调用或批量文件导出，提供 T+1 或实时更新频率，满足您的即时数据需求。
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">海量高质量行业标准数据</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">API / 批量导出等多种交付形态</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">严格的数据安全与合规保障</span>
              </li>
            </ul>
            
            <Link 
              to="/#数据产品"
              className="w-full bg-slate-50 dark:bg-slate-800 text-violet-600 dark:text-violet-400 font-bold py-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 dark:hover:text-white hover:border-violet-600 transition-colors flex items-center justify-center group-hover:shadow-md"
            >
              了解更多 <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
          
          {/* Service 2: Local Deployment */}
          <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
            
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <Box size={32} />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">本地化部署产品</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
              将 Xer 的核心系统能力部署至您的企业内部环境。提供完整的软硬件一体化交付，满足金融级安全合规要求，打造专属的 AI 生产力平台。
            </p>
            
            <ul className="space-y-4 mb-10">
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">支持私有云 / 物理机等多种部署架构</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">标准化的实施与验收流程</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 mr-3 flex-shrink-0"></div>
                <span className="text-slate-600 dark:text-slate-300 text-sm">满足最高级别的数据隐私与安全要求</span>
              </li>
            </ul>
            
            <Link 
              to="/#business"
              className="w-full bg-slate-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 font-bold py-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 dark:hover:text-white hover:border-emerald-600 transition-colors flex items-center justify-center group-hover:shadow-md"
            >
              了解更多 <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
