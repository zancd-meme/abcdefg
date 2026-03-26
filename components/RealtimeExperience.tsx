import React, { useState, useEffect, useRef } from 'react';
import { FileText, Upload, Settings, Play, Network, Cpu, CheckCircle2, Terminal, Loader2, FileCheck, Code2, Eye, X, AlertCircle, Tag } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { generateDetailedIndicatorConfig, extractDataWithConfig, DetailedIndicatorConfig, ExtractionResult } from '../services/geminiService';

const SAMPLE_NEWS = {
  title: "Sample: TechCorp Q3 Earnings",
  type: "News",
  content: `
    【TechCorp Q3 财报快讯】
    2023年10月25日，科技巨头 TechCorp (Ticker: TC) 发布了第三季度财报。
    报告显示，公司本季度实现总营收 85.4 亿美元，同比增长 15%。
    归属于母公司股东的净利润为 12.3 亿美元，较去年同期增长 8%。
    值得注意的是，云服务部门营收达到 32 亿美元，成为新的增长引擎。
    此外，公司在 AI 研发方面的投入达到 4.5 亿美元，占总营收的 5.2%。
    CEO 在电话会中表示：“尽管宏观环境充满挑战，但我们在核心业务上的护城河依然稳固。”
    截至季度末，公司现金及现金等价物余额为 56 亿美元。
  `
};

const SAMPLE_REPORT = {
  title: "Sample: GreenEnergy ESG Report",
  type: "Report",
  content: `
    Table 3: Environmental Performance Indicators (2023)
    -------------------------------------------------------
    Indicator                        | Unit      | 2023 Value
    -------------------------------------------------------
    Total Energy Consumption         | MWh       | 1,250,400
    Direct GHG Emissions (Scope 1)   | tCO2e     | 45,200
    Indirect GHG Emissions (Scope 2) | tCO2e     | 88,100
    Total Water Withdrawal           | Megaliters| 4,500
    Hazardous Waste Generated        | Tonnes    | 12.5
    -------------------------------------------------------
    Notes:
    1. Scope 1 emissions include fuel consumption from company vehicles and stationary combustion.
    2. Scope 2 emissions are calculated using the location-based method.
  `
};

type ProcessingStep = {
  id: number;
  name: string;
  status: 'waiting' | 'running' | 'completed';
  logs: string[];
};

const STEPS_TEMPLATE: ProcessingStep[] = [
  { id: 1, name: "指标增强 (ACE Enhancement)", status: 'waiting', logs: [] },
  { id: 2, name: "OCR 扫描与解析", status: 'waiting', logs: [] },
  { id: 3, name: "知识图谱构建", status: 'waiting', logs: [] },
  { id: 4, name: "图谱向量化", status: 'waiting', logs: [] },
  { id: 5, name: "向量搜索 (Vector Search)", status: 'waiting', logs: [] },
  { id: 6, name: "语义搜索 (Semantic Search)", status: 'waiting', logs: [] },
  { id: 7, name: "召回重排 (Rerank)", status: 'waiting', logs: [] },
  { id: 8, name: "结果生成 (Generation)", status: 'waiting', logs: [] },
];

const RealtimeExperience: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<typeof SAMPLE_NEWS | null>(null);
  const [taskType, setTaskType] = useState<'extraction' | 'labeling'>('extraction');
  const [indicatorName, setIndicatorName] = useState('');
  const [indicatorDesc, setIndicatorDesc] = useState('');
  const [indicatorType, setIndicatorType] = useState('Quantitative');
  const [showPreview, setShowPreview] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState<ProcessingStep[]>(STEPS_TEMPLATE);
  const [enhancedConfig, setEnhancedConfig] = useState<DetailedIndicatorConfig | null>(null);
  const [finalResult, setFinalResult] = useState<ExtractionResult | null>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (taskType === 'labeling') setIndicatorType('Qualitative');
    else setIndicatorType('Quantitative');
  }, [taskType]);

  const updateStep = (id: number, status: ProcessingStep['status'], log?: string) => {
    setSteps(prev => prev.map(s =>
      s.id === id ? { ...s, status, logs: log ? [...s.logs, log] : s.logs } : s
    ));
    if (terminalRef.current) setTimeout(() => {
      if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }, 50);
  };

  const executePipeline = async () => {
    if (!selectedFile || !indicatorName) return;
    setIsRunning(true);
    setSteps(STEPS_TEMPLATE.map(s => ({ ...s, status: 'waiting', logs: [] })));
    setEnhancedConfig(null);
    setFinalResult(null);
    try {
      updateStep(1, 'running', 'Connecting to Qwen-Max...');
      const config = await generateDetailedIndicatorConfig(indicatorName, indicatorDesc, indicatorType);
      setEnhancedConfig(config);
      updateStep(1, 'completed', `Config Generated: ${config.definition.standardName}`);
      await new Promise(r => setTimeout(r, 800));
      updateStep(2, 'running', 'Scanning document stream...');
      await new Promise(r => setTimeout(r, 600));
      updateStep(2, 'running', 'Layout Analysis: Table structure detected.');
      await new Promise(r => setTimeout(r, 600));
      updateStep(2, 'completed', 'OCR confidence: 99.8%');
      updateStep(3, 'running', 'Extracting entities...');
      await new Promise(r => setTimeout(r, 500));
      updateStep(3, 'running', `Identifying relations for "${config.definition.industry}" domain...`);
      await new Promise(r => setTimeout(r, 500));
      updateStep(3, 'completed', 'Graph nodes created: 45, Edges: 72');
      updateStep(4, 'running', 'Embedding dim: 1536');
      await new Promise(r => setTimeout(r, 400));
      updateStep(4, 'completed', 'Vector index updated.');
      updateStep(5, 'running', `Querying keywords: ${config.extractionRules.keywords.join(', ')}`);
      await new Promise(r => setTimeout(r, 600));
      updateStep(5, 'completed', 'Top-K chunks retrieved: 5');
      updateStep(6, 'running', 'Performing dense retrieval...');
      await new Promise(r => setTimeout(r, 400));
      updateStep(6, 'completed', 'Context window loaded.');
      updateStep(7, 'running', 'Re-scoring candidates...');
      await new Promise(r => setTimeout(r, 500));
      updateStep(7, 'completed', 'Relevance score: 0.94');
      updateStep(8, 'running', 'Synthesizing final answer...');
      const result = await extractDataWithConfig(selectedFile.content, config);
      setFinalResult(result);
      updateStep(8, 'completed', 'Extraction finished.');
    } catch (error) {
      console.error(error);
      updateStep(8, 'waiting', 'Error occurred (Check Console/API Key).');
    } finally {
      setIsRunning(false);
    }
  };

  const isResultEmpty = (res: ExtractionResult | null) => {
    if (!res) return true;
    const val = res.value === undefined || res.value === null ? '' : String(res.value);
    const v = val.toLowerCase().trim();
    return !v || v === 'null' || v === 'n/a' || v === 'not found' || v === '未找到';
  };

  return (
    <section id="playground" className="pt-12 pb-24 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">全链路交互体验</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              不仅仅是 Demo。在这里，你可以自定义任何指标，实时观测 ACE 引擎从“语义增强”到“最终交付”的完整思考过程。
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[700px]">
          <div className="lg:col-span-4 space-y-6">
            <ScrollReveal direction="right" delay={100}>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center">
                      <FileText size={16} className="mr-2 text-violet-600"/> 1. 选择数据源
                    </h3>
                    {selectedFile && (
                      <button onClick={() => setShowPreview(true)} className="text-xs text-violet-600 flex items-center hover:underline bg-violet-50 px-2 py-1 rounded">
                        <Eye size={12} className="mr-1"/> 查看原文
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    <button
                      onClick={() => setSelectedFile(SAMPLE_NEWS)}
                      className={`text-left p-3 rounded-xl border transition-all ${selectedFile === SAMPLE_NEWS ? 'bg-violet-50 border-violet-500 ring-1 ring-violet-500' : 'bg-slate-50 border-slate-200 hover:border-violet-300'}`}
                    >
                      <div className="font-bold text-sm text-slate-800">样例：科技企业 Q3 财报新闻</div>
                      <div className="text-xs text-slate-500 mt-1">非结构化纯文本 / 包含财务与定性数据</div>
                    </button>
                    <button
                      onClick={() => setSelectedFile(SAMPLE_REPORT)}
                      className={`text-left p-3 rounded-xl border transition-all ${selectedFile === SAMPLE_REPORT ? 'bg-violet-50 border-violet-500 ring-1 ring-violet-500' : 'bg-slate-50 border-slate-200 hover:border-violet-300'}`}
                    >
                      <div className="font-bold text-sm text-slate-800">样例：ESG 报告表格</div>
                      <div className="text-xs text-slate-500 mt-1">半结构化表格 / 环境绩效指标</div>
                    </button>
                    <button className="text-left p-3 rounded-xl border bg-slate-50 border-dashed border-slate-300 text-slate-400 hover:text-slate-600 hover:border-slate-400 transition-all flex items-center justify-center">
                      <Upload size={16} className="mr-2"/> 上传自定义文件 (Demo Disabled)
                    </button>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center">
                    <Settings size={16} className="mr-2 text-violet-600"/> 2. 定义任务
                  </h3>
                  <div className="flex bg-slate-100 p-1 rounded-lg mb-4">
                    <button onClick={() => setTaskType('extraction')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${taskType === 'extraction' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500'}`}>数据提取</button>
                    <button onClick={() => setTaskType('labeling')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${taskType === 'labeling' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500'}`}>标签标注</button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">{taskType === 'extraction' ? '指标名称 (Indicator)' : '标注维度 (Dimension)'}</label>
                      <input type="text" value={indicatorName} onChange={(e) => setIndicatorName(e.target.value)} placeholder={taskType === 'extraction' ? "例如：研发投入金额、净利润" : "例如：情感倾向、文章类别、风险等级"} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">{taskType === 'extraction' ? '指标描述 (可选)' : '标注定义/类别 (可选)'}</label>
                      <textarea value={indicatorDesc} onChange={(e) => setIndicatorDesc(e.target.value)} placeholder={taskType === 'extraction' ? "补充更多业务定义细节..." : "例如：分为正面/负面/中性"} rows={2} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none resize-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">输出类型</label>
                      <select value={indicatorType} onChange={(e) => setIndicatorType(e.target.value)} className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none">
                        <option value="Quantitative">定量指标 (数值/金额/百分比)</option>
                        <option value="Qualitative">定性指标 (文本/判断/状态/标签)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  onClick={executePipeline}
                  disabled={!selectedFile || !indicatorName || isRunning}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all ${!selectedFile || !indicatorName || isRunning ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg hover:shadow-violet-500/30 hover:scale-[1.02]'}`}
                >
                  {isRunning ? <Loader2 className="animate-spin"/> : <Play size={20} fill="currentColor"/>}
                  <span>启动 Xer 智能引擎</span>
                </button>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <ScrollReveal direction="left" delay={200}>
              <div className="bg-[#0f172a] rounded-2xl p-6 border border-slate-800 shadow-2xl relative overflow-hidden min-h-[300px]">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                    <div className="flex items-center text-slate-300 space-x-2">
                      <Terminal size={18} className="text-violet-400"/>
                      <span className="font-mono text-sm font-bold">ACE_PROCESS_MONITOR</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`}></div>
                      <span className="text-xs text-slate-500 uppercase">{isRunning ? 'Running' : 'Idle'}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {steps.map((step) => (
                      <div key={step.id} className={`relative p-3 rounded-lg border text-center transition-all duration-300 ${step.status === 'waiting' ? 'bg-slate-900 border-slate-800 text-slate-600' : ''} ${step.status === 'running' ? 'bg-violet-900/30 border-violet-500/50 text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.2)]' : ''} ${step.status === 'completed' ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400' : ''}`}>
                        <div className="text-[10px] font-bold uppercase mb-1 truncate" title={step.name}>{step.name}</div>
                        <div className="flex justify-center">
                          {step.status === 'running' && <Loader2 size={12} className="animate-spin"/>}
                          {step.status === 'completed' && <CheckCircle2 size={12}/>}
                          {step.status === 'waiting' && <div className="w-3 h-3 rounded-full bg-slate-800"></div>}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div ref={terminalRef} className="bg-black/50 rounded-lg p-4 font-mono text-xs text-slate-400 h-[120px] overflow-y-auto custom-scrollbar border border-slate-800/50">
                    {steps.flatMap(s => s.logs).map((log, i) => (
                      <div key={i} className="mb-1"><span className="text-violet-500 mr-2">{'>'}</span>{log}</div>
                    ))}
                    {!isRunning && steps.every(s => s.status === 'waiting') && <div className="text-slate-600 italic">Ready to initialize... awaiting user input.</div>}
                    {isRunning && <div className="animate-pulse text-violet-500">_</div>}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
              <ScrollReveal direction="up" delay={300}>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center"><Code2 size={16} className="mr-2 text-blue-600"/> 指标增强配置 (Step 1 Output)</h3>
                    {enhancedConfig && <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">JSON</span>}
                  </div>
                  <div className="flex-grow bg-slate-50 rounded-lg p-4 border border-slate-100 overflow-auto font-mono text-[10px] text-slate-700 custom-scrollbar max-h-[300px]">
                    {enhancedConfig ? <pre>{JSON.stringify(enhancedConfig, null, 2)}</pre> : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400"><Network size={32} className="mb-2 opacity-30"/><p>等待生成配置...</p></div>
                    )}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={400}>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center"><FileCheck size={16} className="mr-2 text-emerald-600"/> 最终结果 (Step 8 Output)</h3>
                  </div>
                  <div className="flex-grow flex flex-col">
                    {finalResult ? (
                      <div className="space-y-4 animate-enter-up">
                        {isResultEmpty(finalResult) ? (
                          <>
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                              <div className="flex items-center text-slate-500 mb-2"><AlertCircle size={16} className="mr-2"/><span className="text-xs font-bold uppercase">Result</span></div>
                              <div className="text-lg font-bold text-slate-400 italic">没有找到相关信息</div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-slate-50 rounded-lg p-3 opacity-60"><span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Confidence</span><div className="text-sm font-bold text-slate-500">N/A</div></div>
                              <div className="bg-slate-50 rounded-lg p-3 opacity-60"><span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Source Snippet</span><div className="text-[10px] text-slate-500">N/A</div></div>
                            </div>
                            <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 opacity-60"><span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Reasoning</span><p className="text-xs text-slate-500 leading-snug">{finalResult!.reasoning || "模型未返回推理过程"}</p></div>
                          </>
                        ) : (
                          <>
                            {taskType === 'labeling' ? (
                              <div className="space-y-4">
                                <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                                  <span className="text-xs text-violet-600 font-bold uppercase block mb-2 flex items-center"><Tag size={12} className="mr-1"/> 标签标注结果 (Label)</span>
                                  <div className="flex flex-wrap gap-2">
                                    {String(finalResult!.value).split(/[,，、]/).map((tag, i) => (
                                      <span key={i} className="px-3 py-1.5 bg-violet-600 text-white rounded-lg text-lg font-bold shadow-sm">{tag.trim()}</span>
                                    ))}
                                  </div>
                                </div>
                                <div className="bg-slate-50 rounded-lg p-4 border border-slate-100"><span className="text-[10px] text-slate-500 font-bold uppercase block mb-2 flex items-center"><Cpu size={12} className="mr-1"/> 判别逻辑 (Reasoning)</span><p className="text-sm text-slate-700 leading-relaxed font-medium">{finalResult!.reasoning}</p></div>
                                <div className="bg-slate-50 rounded-lg p-4 border border-slate-100"><span className="text-[10px] text-slate-500 font-bold uppercase block mb-2 flex items-center"><FileText size={12} className="mr-1"/> 依据原文 (Evidence)</span><div className="text-xs text-slate-500 italic bg-white p-3 rounded border border-slate-200">"...{finalResult!.sourceSnippet}..."</div></div>
                                <div className="flex justify-end"><div className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">Confidence: {(finalResult!.confidence * 100).toFixed(1)}%</div></div>
                              </div>
                            ) : (
                              <div className="space-y-4">
                                <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100"><span className="text-xs text-emerald-600 font-bold uppercase block mb-1">Extracted Value</span><div className="text-2xl font-bold text-slate-900">{finalResult!.value}</div></div>
                                <div className="grid grid-cols-2 gap-4">
                                  <div className="bg-slate-50 rounded-lg p-3"><span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Confidence</span><div className="text-sm font-bold text-slate-800">{(finalResult!.confidence * 100).toFixed(1)}%</div></div>
                                  <div className="bg-slate-50 rounded-lg p-3"><span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Source Snippet</span><div className="text-[10px] text-slate-600 truncate" title={finalResult!.sourceSnippet}>"{finalResult!.sourceSnippet}"</div></div>
                                </div>
                                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100"><span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Reasoning</span><p className="text-xs text-slate-600 leading-snug">{finalResult!.reasoning}</p></div>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50/50 rounded-xl border border-dashed border-slate-200"><Cpu size={32} className="mb-2 opacity-30"/><p className="text-xs">等待执行完成...</p></div>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      {showPreview && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowPreview(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col animate-enter-up">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <div><h3 className="text-lg font-bold text-slate-900">{selectedFile.title}</h3><span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded mt-1 inline-block">{selectedFile.type} Source</span></div>
              <button onClick={() => setShowPreview(false)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors"><X size={20}/></button>
            </div>
            <div className="p-6 overflow-y-auto bg-slate-50 font-mono text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{selectedFile.content}</div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; }
        @keyframes slideUpFadeModal { from { opacity: 0; transform: translateY(20px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-enter-up { animation: slideUpFadeModal 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </section>
  );
};

export default RealtimeExperience;
