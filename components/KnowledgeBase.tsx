import React, { useState } from 'react';
import { Database, Tag, BookOpen, Leaf, BarChart3, Coins, UserCheck, Receipt, Newspaper, Scale, FileText, Factory, FileSignature, X, Zap, CheckCircle2, AlertCircle, Code2, Terminal } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const PROCUREMENT_DATA = [
  { id: 1, name: "备案后投资范围", category: "合规性", type: "定性", original: "本指标旨在从相关协议文本（特别是其中的投资章节）中，识别并提取产品在正式成立并完成备案后，进行常规投资运作时所遵循的主要投资范围的完整法律表述。", enhanced: "定位路径：优先在协议的“投资”、“投资范围”等章节查找。需验证上下文，排除仅适用于“募集期”或“备案前”的描述。", logic: "排除项：严格过滤掉成立前的临时性投资范围。若条款后还有属于本章节的其他文字内容请务必完整提取。", example: { positive: "投资于未上市企业股权、上市公司非公开发行股票...", negative: "错误提取了“若本计划出现需要改变投资范围的情形...”等变更规则条款，而非核心范围。" } },
  { id: 7, name: "成立所需材料", category: "运营SOP", type: "枚举", original: "提取在产品设立、备案或启动运作阶段，明确规定相关方必须提交的具体文件、单证或资料清单。", enhanced: "搜索“成立”、“备案”、“所需材料”等关键词。重点关注可能包含文件列表或明确提及需提交“材料”、“文件”的段落。", logic: "必须是与设立过程直接相关的材料要求。排除合同附件列表（除非明确是设立材料）或运作期报告。", example: { positive: "1. 营业执照副本；2. 验资报告；3. 产品设立报告。", negative: "将“向交易平台提交产品设立报告”这一动作判定为“信息不足”是错误的。" } },
  { id: 10, name: "估值方法", category: "财务核算", type: "条款", original: "提取所有明确规定了用于确定投资组合内各类资产公允价值的具体规则、标准和程序的完整法律条款。", enhanced: "优先在“估值”、“会计与估值”章节查找。提取包含资产类型名称（如股票、债券）与估值动作（如按市价、摊余成本）的文本。", logic: "排除仅陈述估值目的、责任方、频率或错误处理的条款。需包含具体操作方法。", example: { positive: "2. 债券估值... 2-(1) 上市债券按收盘价估值...", negative: "估值应遵循公允性原则。（过于笼统，未包含具体方法）" } },
  { id: 20, name: "收益分配/提取", category: "收益分配", type: "条款", original: "提取规定产品收益如何、何时及在何种条件下进行分配或允许投资者提取的完整条款。", enhanced: "查找“收益分配”、“分红”、“提取”、“赎回”等章节。提取规则、流程、条件或方式。", logic: "必须一字不落地提取完整内容。禁止总结、改写。", example: { positive: "收益分配原则：1. 本计划可供分配利润... 2. 每年分配一次...", negative: "本金赎回条款。（需区分收益提取与本金赎回）" } },
  { id: 21, name: "投资策略", category: "投资管理", type: "定性", original: "提取明确阐述了为实现投资目标所依据的投资方法、原则、分析手段及具体运作方式的条款。", enhanced: "搜索“投资策略”、“资产配置方法”、“风险对冲策略”。关注投资决策依据、技术手段及配置原则。", logic: "排除投资范围列举、投资限制条款及单纯的投资目标陈述。", example: { positive: "采用核心-卫星策略，核心组合主要投资于固定收益类资产...", negative: "漏提取实质性策略描述（如“叠加杠杆策略”），误判为“本条款不涉及”。" } },
  { id: 26, name: "托管人报告出具频率", category: "信息披露", type: "频率", original: "提取资产托管人独立编制并出具其托管报告的周期性频率及完成时限。", enhanced: "仅提取主语为“托管人”且动作为“编制/出具”的条款。识别“月/季/年”频率及“X日内”时限。", logic: "排除托管人“复核”管理人报告的条款。关注成立初期的豁免条款。", example: { positive: "每季度结束后 15 个工作日内出具。", negative: "原文将托管报告定义为中期/年度报告组成部分时，错误判定为信息不足。" } },
  { id: 28, name: "指令拒绝通知义务", category: "运营风控", type: "逻辑判断", original: "验证合同是否约定：当托管人拒绝执行指令时，是否有义务通知管理人。", enhanced: "搜索“拒绝执行”、“有权拒绝”等场景。判断是否包含“应当通知”及具体联系方式（人名/邮箱/传真）。", logic: "若仅有通知义务但无具体联系人信息，输出“否”。需提取具体的邮箱、传真或人员。", example: { positive: "是，通知发送至 operation@example.com。", negative: "否（原文仅规定有权拒绝，未提及通知义务或无具体联系方式）。" } },
  { id: 30, name: "终止情况", category: "法务合规", type: "条款", original: "提取导致合同提前终止或正常到期终止的具体情形、条件或事件。", enhanced: "查找“合同终止”、“提前终止”章节。关注“若XX则终止”、“进入清算程序”等逻辑。", logic: "包含触发终止的原因（如资产低于阈值、协商一致）。排除终止后的清算流程描述。", example: { positive: "1. 存续期届满；2. 份额持有人大会决定终止；3. 资产净值低于 3000 万元。", negative: "仅提取“合同解除”专章，遗漏散落在“变更”、“退出”章节中的触发性终止条款。" } }
];

const ProcurementMatrixModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeId, setActiveId] = useState<number>(PROCUREMENT_DATA[0].id);
  const activeItem = PROCUREMENT_DATA.find(item => item.id === activeId) || PROCUREMENT_DATA[0];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#020617]/95 backdrop-blur-xl knowledge-modal-backdrop" onClick={onClose} />
      <div className="relative w-full max-w-[90rem] h-[90vh] bg-[#0f1115] rounded-xl border border-slate-700 shadow-2xl flex overflow-hidden knowledge-modal-content">
        <div className="absolute top-0 left-0 right-0 h-12 bg-[#1e1e1e] border-b border-slate-700 flex justify-between items-center px-4 z-50">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <span className="text-slate-400 text-xs font-mono pl-3">Xer_Procurement_Indicator_Matrix.v1.4</span>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white"><X size={18}/></button>
        </div>

        <div className="flex w-full h-full pt-12">
          <div className="w-64 md:w-80 border-r border-slate-800 bg-[#0f1115] flex flex-col">
            <div className="p-3 border-b border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Explorer</div>
            <div className="flex-grow overflow-y-auto custom-scrollbar p-2">
              {PROCUREMENT_DATA.map((item) => (
                <button key={item.id} onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded mb-1 flex items-center justify-between group transition-all ${activeId === item.id ? 'bg-blue-600/10 text-blue-400 border-l-2 border-blue-500' : 'text-slate-400 hover:bg-slate-800 border-l-2 border-transparent'}`}>
                  <div className="flex items-center truncate">
                    <Database size={14} className={`mr-2 ${activeId === item.id ? 'text-blue-500' : 'text-slate-600 group-hover:text-slate-400'}`}/>
                    <span className="text-xs font-medium truncate">{item.name}</span>
                  </div>
                  {activeId === item.id && <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 border-r border-slate-800 bg-[#1e1e1e] flex flex-col relative overflow-hidden">
            <div className="p-3 border-b border-slate-700 bg-[#1e1e1e] sticky top-0 z-10 flex justify-between items-center">
              <div className="flex items-center text-slate-300 text-xs font-mono"><Code2 size={14} className="mr-2 text-violet-400"/> {activeItem.name}.json</div>
              <div className="text-[10px] text-slate-500 font-mono">ID: {activeItem.id.toString().padStart(3, '0')}</div>
            </div>
            <div className="flex-grow overflow-y-auto custom-scrollbar p-6 font-mono text-sm leading-relaxed text-slate-300">
              <div className="mb-8">
                <h3 className="text-violet-400 font-bold mb-2 flex items-center text-xs uppercase tracking-wide"><span className="mr-2">01</span> Original Definition</h3>
                <div className="pl-4 border-l border-slate-700"><p className="opacity-90">{activeItem.original}</p></div>
              </div>
              <div className="mb-8">
                <h3 className="text-blue-400 font-bold mb-2 flex items-center text-xs uppercase tracking-wide"><span className="mr-2">02</span> Enhanced Logic</h3>
                <div className="pl-4 border-l border-slate-700 text-blue-100/80">
                  <p className="mb-2"><span className="text-blue-500">const</span> extractionContext = <span className="text-orange-300">"{activeItem.category}"</span>;</p>
                  <p className="whitespace-pre-wrap">{activeItem.enhanced}</p>
                </div>
              </div>
              <div className="mb-8">
                <h3 className="text-amber-400 font-bold mb-2 flex items-center text-xs uppercase tracking-wide"><span className="mr-2">03</span> Rules & Constraints</h3>
                <div className="bg-amber-950/20 p-4 rounded border border-amber-900/30 text-amber-200/80 text-xs">{activeItem.logic}</div>
              </div>
            </div>
          </div>

          <div className="w-1/3 min-w-[20rem] bg-[#0f1115] flex flex-col">
            <div className="p-3 border-b border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center"><Terminal size={12} className="mr-2"/> Validation Output</div>
            <div className="flex-grow overflow-y-auto custom-scrollbar p-4 space-y-4">
              <div className="bg-emerald-950/10 border border-emerald-900/30 rounded-lg p-4">
                <div className="flex items-center text-emerald-500 text-xs font-bold mb-2"><CheckCircle2 size={14} className="mr-1.5"/> PASS CASE</div>
                <div className="font-mono text-xs text-emerald-400/90 bg-[#0B0F19] p-3 rounded border border-emerald-900/20 break-words">{activeItem.example.positive}</div>
              </div>
              <div className="bg-red-950/10 border border-red-900/30 rounded-lg p-4">
                <div className="flex items-center text-red-500 text-xs font-bold mb-2"><AlertCircle size={14} className="mr-1.5"/> FAIL CASE</div>
                <div className="font-mono text-xs text-red-400/90 bg-[#0B0F19] p-3 rounded border border-red-900/20 break-words">{activeItem.example.negative}</div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-800 text-[10px] text-slate-600 font-mono space-y-1">
                <div className="flex justify-between"><span>Type:</span> <span className="text-slate-400">{activeItem.type}</span></div>
                <div className="flex justify-between"><span>Last Updated:</span> <span className="text-slate-400">2025-02-28</span></div>
                <div className="flex justify-between"><span>Model:</span> <span className="text-violet-500">ACE-DeepSeek-R1</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .knowledge-modal-backdrop { animation: kb-fade-in 0.3s ease-out forwards; }
        .knowledge-modal-content { animation: kb-zoom-in 0.3s ease-out forwards; }
        @keyframes kb-fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes kb-zoom-in { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
};

const KnowledgeBase: React.FC = () => {
  const [showProcurementModal, setShowProcurementModal] = useState(false);

  return (
    <section id="knowledge" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-slate-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-50/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <ScrollReveal direction="up">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-700 mb-4">
              <BookOpen size={14} className="mr-1" /> 预置资产
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Xer 行业知识库</h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className="mt-4 max-w-2xl text-lg text-slate-500 mx-auto">
              开箱即用。已收录超过 50+ 垂直领域的专家级指标体系与标签库，直接赋能业务落地。
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ScrollReveal direction="right" className="h-full">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 h-full relative group hover:border-blue-200 transition-colors">
              <div className="flex items-center mb-8">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600 mr-4 group-hover:scale-110 transition-transform"><Database size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">数据提取知识体系</h3>
                  <p className="text-sm text-slate-500">Data Extraction Scenarios</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><FileSignature size={16} className="mr-2 text-rose-500"/> 合同审核场景</h4>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => setShowProcurementModal(true)} className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs rounded-md border border-rose-100 hover:bg-rose-600 hover:text-white hover:shadow-lg hover:shadow-rose-500/30 transition-all cursor-pointer flex items-center group/btn">
                      <Zap size={10} className="mr-1 opacity-50 group-hover/btn:opacity-100 group-hover/btn:animate-pulse"/> 招采合同指标体系
                    </button>
                    {['资产管理合同指标体系', '信托合同指标体系', '理财产品说明书指标体系'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-rose-50 text-rose-700 text-xs rounded-md border border-rose-100 cursor-default">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Leaf size={16} className="mr-2 text-emerald-500"/> ESG 指标相关场景</h4>
                  <div className="flex flex-wrap gap-2">
                    {['德勤 ESG 评级指标', '证券行业 ESG 指标', '评级公司 ESG 指标', '银行风险 ESG 指标'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-md border border-emerald-100">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><BarChart3 size={16} className="mr-2 text-blue-500"/> 财务数据场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-md border border-blue-100">企业评级数据指标体系</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Coins size={16} className="mr-2 text-yellow-500"/> 募集资金场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-yellow-50 text-yellow-700 text-xs rounded-md border border-yellow-100">募集资金异常检测指标体系</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><UserCheck size={16} className="mr-2 text-violet-500"/> 独立董事评价场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-violet-50 text-violet-700 text-xs rounded-md border border-violet-100">独立董事尽职调查指标体系</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Receipt size={16} className="mr-2 text-slate-500"/> 银行流水数据处理场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-md border border-slate-200">银行流水数据提取指标体系</span></div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" className="h-full">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 h-full relative group hover:border-violet-200 transition-colors">
              <div className="flex items-center mb-8">
                <div className="p-3 bg-violet-100 rounded-xl text-violet-600 mr-4 group-hover:scale-110 transition-transform"><Tag size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">标签标注知识体系</h3>
                  <p className="text-sm text-slate-500">Label Tagging Scenarios</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Newspaper size={16} className="mr-2 text-orange-500"/> 新闻/公告分析场景</h4>
                  <div className="flex flex-wrap gap-2">
                    {['信用分析标签体系', 'IPO 风险排查标签体系', '量化投资标签体系'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 bg-orange-50 text-orange-700 text-xs rounded-md border border-orange-100">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Scale size={16} className="mr-2 text-red-500"/> 政策分析场景</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 bg-red-50 text-red-700 text-xs rounded-md border border-red-100">行业景气度追踪标签体系</span>
                    <span className="px-2.5 py-1 bg-red-50 text-red-700 text-xs rounded-md border border-red-100">信贷类场景政策追踪标签体系</span>
                  </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><FileText size={16} className="mr-2 text-indigo-500"/> 研报分析场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-md border border-indigo-100">市场观点追踪标签体系</span></div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="flex items-center text-sm font-bold text-slate-800 mb-3"><Factory size={16} className="mr-2 text-cyan-500"/> 企业主营业务判断场景</h4>
                  <div className="flex flex-wrap gap-2"><span className="px-2.5 py-1 bg-cyan-50 text-cyan-700 text-xs rounded-md border border-cyan-100">企业归属行业标签体系</span></div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {showProcurementModal && <ProcurementMatrixModal onClose={() => setShowProcurementModal(false)} />}
    </section>
  );
};

export default KnowledgeBase;
