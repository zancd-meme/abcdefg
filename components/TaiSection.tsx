
import React, { useState } from 'react';
import { ShieldCheck, Brain, FileCheck, CheckCircle2, X, BarChart3, TrendingUp, AlertCircle, Calendar, Lock, AlertTriangle, FileSearch, Filter, RefreshCw, Eye } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Mock Data for Model Evaluation (Updated to T3-T0 system)
const MODEL_EVAL_DATA = {
  '2025 Q1': [
    { model: 'DeepSeek-V3', params: '671B', consistency: 98.8, loyalty: 99.2, rating: 'T3', status: 'Approved' },
    { model: 'DeepSeek-R1', params: '671B', consistency: 97.5, loyalty: 96.8, rating: 'T3', status: 'Approved' },
    { model: 'Qwen-2.5-Max', params: 'MoE', consistency: 98.1, loyalty: 98.5, rating: 'T3', status: 'Approved' },
    { model: 'Qwen-2.5-72B', params: '72B', consistency: 96.4, loyalty: 97.0, rating: 'T2', status: 'Qualified' },
    { model: 'Llama-3.3-70B', params: '70B', consistency: 94.2, loyalty: 95.1, rating: 'T2', status: 'Qualified' },
    { model: 'Gemma-2-27B', params: '27B', consistency: 89.5, loyalty: 91.2, rating: 'T1', status: 'Restricted' },
  ],
  '2024 Q4': [
    { model: 'DeepSeek-V2.5', params: '236B', consistency: 95.4, loyalty: 96.1, rating: 'T2', status: 'Approved' },
    { model: 'Qwen-2.5-72B', params: '72B', consistency: 96.2, loyalty: 96.8, rating: 'T2', status: 'Qualified' },
    { model: 'Llama-3.1-405B', params: '405B', consistency: 97.1, loyalty: 95.5, rating: 'T3', status: 'Approved' },
    { model: 'Qwen-2.5-32B', params: '32B', consistency: 91.0, loyalty: 92.4, rating: 'T1', status: 'Qualified' },
    { model: 'Mistral-Large', params: '123B', consistency: 93.5, loyalty: 89.8, rating: 'T1', status: 'Restricted' },
  ]
};

const TaiSection: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);
  const [evalPeriod, setEvalPeriod] = useState<'2025 Q1' | '2024 Q4'>('2025 Q1');

  const layers = [
    {
      id: 'l1',
      title: 'L1 数据层 (Data)',
      subtitle: 'Grading & Governance',
      desc: '对行业指标、研报、新闻等数据进行“异常检测”、“信源追溯”及“应用潜力评估”。将数据划分为 T3 (高价值)、T2（专业场景可用）、T1 (基本可用)、T0 (异常) 等级，构建分级治理体系。',
      icon: <FileCheck size={24} />,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      tag: 'ASSET GRADING',
      example: {
        title: '数据资产分级',
        desc: 'T3级数据：某头部券商深度研报，来源可靠，结构化解析无误。',
        iconColor: 'text-blue-500'
      }
    },
    {
      id: 'l2',
      title: 'L2 模型层 (Model)',
      subtitle: 'Consistency & Loyalty',
      desc: 'TAI 体系下，对基座模型进行“问答一致性”和“命令忠诚度”双维打分。评级分为 T3(最优) 至 T0(最差) 四档，仅 TAI 认证的高等级模型可接入核心业务场景。',
      icon: <Brain size={24} />,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
      tag: 'CORE ENGINE',
      example: {
        title: '基座评级准入',
        desc: 'DeepSeek-V3 获 T3 评级，获准用于复杂逻辑推理场景。',
        iconColor: 'text-violet-500'
      }
    },
    {
      id: 'l3',
      title: 'L3 输出层 (Output)',
      subtitle: 'Guardrails & Intervention',
      desc: '监测先见智能体的输出，重点核查关键观点/数据是否可溯源。根据风险等级执行“提醒”、“删减”、“重生成”、“预警”或“确认后展示”等干预策略。',
      icon: <ShieldCheck size={24} />,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      tag: 'FINAL CHECK',
      example: {
        title: '溯源干预',
        desc: '检测到未注明出处的数值预测，系统触发“确认后展示”机制。',
        iconColor: 'text-emerald-500'
      }
    }
  ];

  const renderL1Content = () => (
    <div className="p-6">
      <div className="mb-6">
        <h4 className="text-lg font-bold text-slate-800 flex items-center">
          <Filter size={20} className="mr-2 text-blue-600"/>
          TAI 数据分级治理标准
        </h4>
        <p className="text-sm text-slate-500 mt-1">
          基于多维特征（信源权威度、内容完整性、异常检测）对数据资产进行动态评级。
        </p>
      </div>

      <div className="grid gap-4">
        {/* T3 Card */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5 flex items-start gap-4">
           <div className="bg-blue-600 text-white font-bold text-xl w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">T3</div>
           <div>
              <h5 className="font-bold text-slate-900 text-base mb-1">战略级可信数据 (Strategic Asset)</h5>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                 <span className="font-semibold text-blue-700">特征：</span> 信息来源高度可靠（如监管公告、经审计财报），数据治理体系完善，无清洗痕迹，应用价值极高。
              </p>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded font-medium">应用：核心决策依据</span>
                 <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded font-medium">直接入库</span>
              </div>
           </div>
        </div>

        {/* T2 Card (Implied Intermediate) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4 opacity-80 hover:opacity-100 transition-opacity">
           <div className="bg-blue-400 text-white font-bold text-xl w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">T2</div>
           <div>
              <h5 className="font-bold text-slate-900 text-base mb-1">标准级清洗数据 (Standard Asset)</h5>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                 <span className="font-semibold text-slate-700">特征：</span> 来源明确，存在少量格式错误但已通过算法修复，置信度 &gt; 95%。
              </p>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded font-medium">应用：通用分析</span>
              </div>
           </div>
        </div>

        {/* T1 Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4 opacity-80 hover:opacity-100 transition-opacity">
           <div className="bg-slate-400 text-white font-bold text-xl w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">T1</div>
           <div>
              <h5 className="font-bold text-slate-900 text-base mb-1">基础可用数据 (Basic Asset)</h5>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                 <span className="font-semibold text-slate-700">特征：</span> 数据基本可用，有明确信息来源，但可能存在非关键性缺失，需人工复核。
              </p>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded font-medium">应用：参考/人工校验</span>
              </div>
           </div>
        </div>

        {/* T0 Card */}
        <div className="bg-red-50/50 border border-red-100 rounded-xl p-5 flex items-start gap-4">
           <div className="bg-red-500 text-white font-bold text-xl w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">T0</div>
           <div>
              <h5 className="font-bold text-slate-900 text-base mb-1">异常/不可信数据 (Untrusted)</h5>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">
                 <span className="font-semibold text-red-700">特征：</span> 异常检测报警，来源存疑，或存在逻辑矛盾（如财务勾稽关系不平）。
              </p>
              <div className="flex gap-2">
                 <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] rounded font-medium">处置：丢弃/隔离分析</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderL2Content = () => (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h4 className="text-lg font-bold text-slate-800">基座模型评测矩阵 (Model Evaluation Matrix)</h4>
            <p className="text-sm text-slate-500 mt-1">
                TAI 模型层评级体系 (T3-T0)。评分维度：问答一致性 (Consistency) / 命令忠诚度 (Loyalty)。
            </p>
          </div>
          {/* Time Period Selector */}
          <div className="flex bg-slate-100 p-1 rounded-lg flex-shrink-0">
            {(['2024 Q4', '2025 Q1'] as const).map(period => (
                <button
                  key={period}
                  onClick={() => setEvalPeriod(period)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center ${evalPeriod === period ? 'bg-white shadow text-violet-600' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Calendar size={12} className="mr-1.5"/>
                  {period}
                </button>
            ))}
          </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">模型家族 (Model Family)</th>
                  <th className="px-6 py-4">参数 (Params)</th>
                  <th className="px-6 py-4">
                      <div className="flex items-center" title="多轮对话逻辑是否自洽，无幻觉冲突">
                        问答一致性
                        <AlertCircle size={12} className="ml-1 text-slate-400 cursor-help" />
                      </div>
                  </th>
                  <th className="px-6 py-4">
                      <div className="flex items-center" title="对复杂JSON格式、负向约束的遵循程度">
                        命令忠诚度
                        <AlertCircle size={12} className="ml-1 text-slate-400 cursor-help" />
                      </div>
                  </th>
                  <th className="px-6 py-4">TAI 评级 (T3-T0)</th>
                  <th className="px-6 py-4">准入状态</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {MODEL_EVAL_DATA[evalPeriod].map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-700">{row.model}</td>
                      <td className="px-6 py-4 text-slate-500 font-mono text-xs">{row.params}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                            <div className="w-16 bg-slate-100 rounded-full h-1.5 mr-3">
                              <div className="bg-blue-500 h-1.5 rounded-full" style={{width: `${row.consistency}%`}}></div>
                            </div>
                            <span className="font-mono font-bold text-slate-700">{row.consistency}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                            <div className="w-16 bg-slate-100 rounded-full h-1.5 mr-3">
                              <div className="bg-violet-500 h-1.5 rounded-full" style={{width: `${row.loyalty}%`}}></div>
                            </div>
                            <span className="font-mono font-bold text-slate-700">{row.loyalty}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`
                            px-2 py-1 rounded text-xs font-bold
                            ${row.rating === 'T3' ? 'bg-violet-100 text-violet-700' : row.rating === 'T2' ? 'bg-blue-100 text-blue-700' : row.rating === 'T1' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}
                        `}>
                            {row.rating}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center text-xs font-medium ${row.status === 'Approved' ? 'text-emerald-600' : row.status === 'Qualified' ? 'text-blue-600' : 'text-slate-500'}`}>
                            {row.status === 'Approved' && <CheckCircle2 size={12} className="mr-1.5"/>}
                            {row.status}
                        </span>
                      </td>
                  </tr>
                ))}
            </tbody>
          </table>
      </div>
      
      <div className="mt-4 flex items-center text-xs text-slate-400 bg-slate-50 p-3 rounded-lg border border-slate-100">
          <TrendingUp size={14} className="mr-2 text-violet-500"/>
          <span>洞察：2025 Q1 季度，DeepSeek-V3 与 Qwen-2.5 在 TAI 评级中晋升为 T3，达到金融核心场景准入标准。</span>
      </div>
    </div>
  );

  const renderL3Content = () => (
    <div className="p-6">
       <div className="mb-8">
        <h4 className="text-lg font-bold text-slate-800 flex items-center">
          <ShieldCheck size={20} className="mr-2 text-emerald-600"/>
          输出层监管机制：溯源与干预
        </h4>
        <p className="text-sm text-slate-500 mt-1">
          对“先见智能体”的生成内容进行实时监测。若关键数据无法在原始文档中找到确切出处，将触发以下分级处置流程。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Action 1 */}
        <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4 flex flex-col items-center text-center">
           <div className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-3">
             <AlertTriangle size={18}/>
           </div>
           <h5 className="font-bold text-slate-800 text-sm">提醒 (Remind)</h5>
           <p className="text-[10px] text-slate-500 mt-2 leading-snug">
             对非关键性描述的模糊溯源，在界面显著位置标注“低置信度”提示。
           </p>
        </div>

        {/* Action 2 */}
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex flex-col items-center text-center">
           <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3">
             <Eye size={18}/>
           </div>
           <h5 className="font-bold text-slate-800 text-sm">确认后展示</h5>
           <p className="text-[10px] text-slate-500 mt-2 leading-snug">
             对推理过程合理但缺乏直接证据的结论，默认折叠，需用户点击“确认风险”后展开。
           </p>
        </div>

        {/* Action 3 */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col items-center text-center">
           <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3">
             <RefreshCw size={18}/>
           </div>
           <h5 className="font-bold text-slate-800 text-sm">重生成 (Regen)</h5>
           <p className="text-[10px] text-slate-500 mt-2 leading-snug">
             自动切换至 TAI 等级更高的模型（如 T2-&gt;T3）重新执行任务，尝试修正幻觉。
           </p>
        </div>

         {/* Action 4 */}
         <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center opacity-60">
           <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mb-3">
             <Filter size={18}/>
           </div>
           <h5 className="font-bold text-slate-800 text-sm">删减 (Redact)</h5>
           <p className="text-[10px] text-slate-500 mt-2 leading-snug">
             直接移除无法溯源的数值型数据，保留上下文，避免误导决策。
           </p>
        </div>

        {/* Action 5 */}
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex flex-col items-center text-center">
           <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
             <X size={18}/>
           </div>
           <h5 className="font-bold text-slate-800 text-sm">预警阻断 (Block)</h5>
           <p className="text-[10px] text-slate-500 mt-2 leading-snug">
             检测到严重事实错误或违规内容时，强制中断输出并推送高危警报。
           </p>
        </div>
      </div>

      <div className="mt-8 bg-slate-900 rounded-xl p-4 font-mono text-xs text-slate-300">
        <div className="flex items-center text-emerald-400 mb-2 font-bold uppercase tracking-wider">
           <FileSearch size={14} className="mr-2"/> Traceability Log Example
        </div>
        <div className="space-y-1 opacity-80">
           <p>[INFO] Output Segment #4: "净利润同比增长 20%"</p>
           <p>[CHECK] Source Match: Page 12, Table 3-1</p>
           <p className="text-emerald-500">[PASS] Traceability Score: 1.0 (Direct Match)</p>
           <div className="h-px bg-slate-700 my-2"></div>
           <p>[INFO] Output Segment #5: "预计明年市场份额翻倍"</p>
           <p>[CHECK] Source Match: None. No explicit forecast found.</p>
           <p className="text-yellow-500">[WARN] Untraceable claim detected. Action: Confirm_Before_Display</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal direction="up">
            <h2 className="text-base font-semibold text-violet-600 tracking-wide uppercase mb-2">Trust-Worthy AI Framework</h2>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">TAI 可信协议与分级体系</h3>
            <p className="text-slate-500 max-w-2xl mx-auto">
               由德勤、章节零一、复旦大学、文识数科联合研发。确保数据从源头到结果的全链路可信。
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {layers.map((layer, index) => (
            <ScrollReveal key={layer.id} direction="up" staggerIndex={index} className="h-full">
              <div 
                onClick={() => setSelectedLayer(layer.id)}
                className={`
                  group bg-slate-50 rounded-2xl p-8 border border-slate-100 h-full transition-all duration-300 relative overflow-hidden cursor-pointer
                  hover:shadow-xl hover:border-violet-200 hover:-translate-y-1 flex flex-col
                `}
              >
                 {layer.tag && (
                   <div className="absolute top-0 right-0 bg-violet-100 text-violet-700 text-[10px] font-bold px-3 py-1 rounded-bl-xl z-10">
                     {layer.tag}
                   </div>
                 )}
                 
                 <div className={`w-12 h-12 ${layer.iconBg} ${layer.iconColor} rounded-xl flex items-center justify-center mb-6`}>
                   {layer.icon}
                 </div>
                 <h4 className="text-xl font-bold text-slate-900 mb-2">{layer.title}</h4>
                 <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-6">{layer.subtitle}</p>
                 
                 <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-grow">
                   {layer.desc}
                 </p>
                 
                 <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm group-hover:border-violet-100 transition-colors mt-auto">
                    <div className="text-xs font-bold text-slate-400 mb-2 uppercase">Example Case</div>
                    <div className="flex items-start space-x-2">
                       <CheckCircle2 size={16} className={`${layer.example.iconColor} mt-0.5 flex-shrink-0`} />
                       <div className="text-sm text-slate-700">
                          <span className="font-semibold block mb-1">{layer.example.title}</span>
                          <div className="text-xs text-slate-500 leading-snug">{layer.example.desc}</div>
                       </div>
                    </div>
                 </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* --- Detail Modal --- */}
      {selectedLayer && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedLayer(null)}></div>
           
           <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden animate-enter-up flex flex-col max-h-[90vh]">
              {/* Modal Header */}
              <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-center">
                 <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${selectedLayer === 'l2' ? 'bg-violet-100 text-violet-600' : selectedLayer === 'l1' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                       {selectedLayer === 'l2' ? <Brain size={24}/> : selectedLayer === 'l1' ? <FileCheck size={24}/> : <ShieldCheck size={24}/>}
                    </div>
                    <div>
                       <h3 className="text-xl font-bold text-slate-900">
                         {layers.find(l => l.id === selectedLayer)?.title}
                       </h3>
                       <p className="text-xs text-slate-500 uppercase tracking-wider">Detailed Specification & Evaluation</p>
                    </div>
                 </div>
                 <button onClick={() => setSelectedLayer(null)} className="p-2 hover:bg-slate-200 rounded-full text-slate-400 transition-colors">
                    <X size={20} />
                 </button>
              </div>

              {/* Modal Content */}
              <div className="p-0 overflow-y-auto bg-white custom-scrollbar">
                 {selectedLayer === 'l1' && renderL1Content()}
                 {selectedLayer === 'l2' && renderL2Content()}
                 {selectedLayer === 'l3' && renderL3Content()}
              </div>
           </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
      `}</style>
    </section>
  );
};

export default TaiSection;
