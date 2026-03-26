
import React from 'react';
import { 
  Crosshair, Zap, Terminal, Gamepad2, Award, Star, Trophy 
} from 'lucide-react';

export interface GameDef {
  id: string;
  gameTypeId: number; // Mapping to backend game type
  title: string;
  metaphor: string;
  icon: React.ReactNode;
  gradient: string;
  intro: string;
  highlights: string[];
  scenario: string;
  avgPlayTime: number; // Minutes
  url?: string;
}

export const GAMES_RAW: GameDef[] = [
  {
    id: 'llm_hunter',
    gameTypeId: 2,
    title: 'LLM 幻觉猎人',
    metaphor: 'Hallucination Hunter',
    icon: <Crosshair size={40} />, 
    gradient: 'from-orange-500 to-amber-600',
    intro: '在生成式AI的迷雾中，运用你的智慧分辨事实与虚构。识别LLM产生的似是而非的错误，为模型优化提供关键反馈。',
    highlights: ['幻觉识别', '事实核查', '对抗性测试'],
    scenario: 'Evaluation',
    avgPlayTime: 12,
    url: '/game_illusionHunter.html'
  },
  {
    id: 'entropy_zero',
    gameTypeId: 10,
    title: 'Entropy: Zero (数据熵：归零)',
    metaphor: 'Data Cleaning',
    icon: <Zap size={40} />,
    gradient: 'from-blue-500 to-indigo-600',
    intro: '面对混乱的非结构化数据风暴，利用熵减算法将无序变为有序。消除噪音，提取核心价值。',
    highlights: ['噪音过滤', '结构化', '数据清洗'],
    scenario: 'Preprocessing',
    avgPlayTime: 45
  },
  {
    id: 'evidence_puzzle',
    gameTypeId: 11,
    title: '证据拼图：合规底稿生成',
    metaphor: 'Audit Trail',
    icon: <Terminal size={40} />,
    gradient: 'from-emerald-500 to-teal-600',
    intro: '在海量合同与流水中寻找蛛丝马迹，拼凑出完整的合规证据链。生成的底稿必须经得起最严苛的审计。',
    highlights: ['逻辑推理', '证据链闭环', '合规性检查'],
    scenario: 'Compliance',
    avgPlayTime: 35
  },
  {
    id: 'tag_defense',
    gameTypeId: 12,
    title: 'Tag Defense: Risk Invasion',
    metaphor: 'Risk Tagging',
    icon: <Gamepad2 size={40} />,
    gradient: 'from-red-500 to-pink-600',
    intro: '风险标签塔防！负面舆情和违规事件正发起潮水般的进攻，部署你的智能标签塔来拦截它们。',
    highlights: ['快速反应', '标签策略', '风险拦截'],
    scenario: 'Risk Control',
    avgPlayTime: 28
  },
  {
    id: 'label_factory',
    gameTypeId: 13,
    title: '标签工厂: 三秒定标',
    metaphor: 'Rapid Labeling',
    icon: <Award size={40} />,
    gradient: 'from-violet-500 to-purple-600',
    intro: '极速标注挑战！你只有三秒钟时间来判断文本的情感倾向和类别。准确率与速度的极限考验。',
    highlights: ['直觉反应', '高频标注', '准确率连击'],
    scenario: 'Data Labeling',
    avgPlayTime: 15
  },
  {
    id: 'untrust_hunter',
    gameTypeId: 14,
    title: '幻觉猎人：找出不可信',
    metaphor: 'Trust Scoring',
    icon: <Star size={40} />,
    gradient: 'from-cyan-500 to-blue-600',
    intro: '在一组看似完美的数据报告中，隐藏着来源不明的“不可信”条目。利用 TAI 协议找出它们。',
    highlights: ['溯源检查', '可信度评分', '异常检测'],
    scenario: 'TAI Verification',
    avgPlayTime: 20
  },
  {
    id: 'ace_hunter',
    gameTypeId: 15,
    title: 'ACE 猎手 - 精准协议',
    metaphor: 'Indicator Definition',
    icon: <Crosshair size={40} />,
    gradient: 'from-slate-600 to-slate-800',
    intro: '扮演 ACE 引擎，根据模糊的业务需求，精准狙击出最匹配的“三段式指标定义”。',
    highlights: ['语义理解', '指标构建', '精确匹配'],
    scenario: 'ACE Engine',
    avgPlayTime: 25
  },
  {
    id: 'confidence_auction',
    gameTypeId: 16,
    title: '置信度拍卖：你敢押多少',
    metaphor: 'Confidence Betting',
    icon: <Trophy size={40} />,
    gradient: 'from-yellow-500 to-amber-600',
    intro: '对 AI 提取结果的置信度进行押注。如果你认为 AI 是对的，敢 All-in 吗？',
    highlights: ['概率博弈', '风险评估', '决策自信'],
    scenario: 'Decision Making',
    avgPlayTime: 18
  }
];

// Synced with WorkbenchSelector.tsx systems
export const WORKBENCH_LIST = [
  { id: 'tai_scoring', name: 'TAI 可信AI应用体系', code: 'studio:TAIscoring' },
  { id: 'ace_evolution', name: 'ACE 指标引擎', code: 'studio:evolutionEngine' },
  { id: 'data_production', name: '数据生产车间', code: 'studio:dataFactory' },
  { id: 'pipeline', name: '生产流程监测系统', code: 'studio:pipelineAssembly' },
  { id: 'ai_foundation', name: 'AI 基座', code: 'studio:dashboard' },
  { id: 'internal_model_platform', name: '内部模型调用平台', code: 'studio:AIfoundation' },
  { id: 'spider_foundation', name: '爬虫监测系统', code: 'studio:spiderFoundation' },
  { id: 'xer_mgmt', name: 'Xer 管理中台', code: 'studio:managementCenter' },
  { id: 'coo', name: 'The COO', code: 'studio:coo' },
  { id: 'processMonitor', name: '生产服务状态监控系统', code: 'studio:pms' },
  { id: 'accuracy_tracking', name: '数据精度追踪系统', code: 'studio:accuracy' }
];

// Product Authorization Categories
export const SYSTEM_PRODUCTS = [
  { id: 'sys_xde', name: '文本数据提取 - xDE', code: 'product:xDe' },
  { id: 'sys_xdl', name: '文本数据标注 - xDL', code: 'product:xDL' },
  { id: 'sys_ras', name: '合规审核系统 - RAS', code: 'product:RAS' },
  { id: 'sys_ocr', name: '流水文档处理 - AI OCR', code: 'product:AIOCR' },
  { id: 'sys_xdoc', name: '合同文本生成 - xDoc', code: 'product:xDoc' }
];

export const DATA_PRODUCTS = [
  { id: 'data_quantnova', name: 'QuantNova 数据库', code: 'product:QuantNova' },
  { id: 'data_graph', name: '产业链图谱数据', code: 'product:xSCMD' }
];

export const MODULE_PRODUCTS = [
  { id: 'mod_threelayer', name: '三层模组能力 (API/SDK)', code: 'product:xMI' }
];

export const CUSTOMER_CASES = [
  { id: 'case_reg_director', name: '独立董事尽职判断数据', code: 'customerCase:regulation:regulatorIndependentDirector' },
  { id: 'case_gov_policy', name: '政策分析系统', code: 'customerCase:government:govPolicyAnalysis' },
  { id: 'case_gov_industry', name: '产业洞察分析平台', code: 'customerCase:government:govIndustryInsight' },
  { id: 'case_bank_contract_abnormal', name: '合同异常条款AI检查', code: 'customerCase:bank:bankContractAbnormal' },
  { id: 'case_bank_contract_core', name: '合同核心内容摘取', code: 'customerCase:bank:bankContractCore' },
  { id: 'case_bank_industry_risk', name: '产业洞察分析平台（风控版）', code: 'customerCase:bank:bankIndustryInsightRisk' },
  { id: 'case_bank_policy_risk', name: '政策分析系统（合规版）', code: 'customerCase:bank:bankPolicyAnalysisRisk' },
  { id: 'case_bank_screening', name: '企业初筛系统', code: 'customerCase:bank:bankCompanyScreening' },
  { id: 'case_bank_chain', name: '产业链与链上龙头企业分析系统', code: 'customerCase:bank:bankChainAnalysis' },
  { id: 'case_bank_foresight', name: '先见AI - 银行版', code: 'customerCase:bank:bankForesightAi' },
  { id: 'case_bank_quantnova_risk', name: 'QuantNova数据库 - 风控应用', code: 'customerCase:bank:bankQuantnovaRisk' },
  { id: 'case_bank_industry_marketing', name: '产业洞察分析平台（营销版）', code: 'customerCase:bank:bankIndustryInsightMarketing' },
  { id: 'case_bank_quantnova_marketing', name: 'QuantNova数据库 - 营销应用', code: 'customerCase:bank:bankQuantnovaMarketing' },
  { id: 'case_broker_ocr', name: '流水文档AI OCR', code: 'customerCase:securities:brokerOcr' },
  { id: 'case_broker_ipo', name: 'IPO舆情风险审查系统', code: 'customerCase:securities:brokerIpoRisk' },
  { id: 'case_broker_contract_abnormal', name: '合同异常条款AI检查 (券商)', code: 'customerCase:securities:brokerContractAbnormal' },
  { id: 'case_broker_contract_gen', name: '合同生成系统 - Xer Doc', code: 'customerCase:securities:brokerContractGen' },
  { id: 'case_broker_foresight', name: '先见AI - 券商版', code: 'customerCase:securities:brokerForesightAi' },
  { id: 'case_broker_quantnova', name: 'QuantNova数据库 - 投研应用', code: 'customerCase:securities:brokerQuantnova' },
  { id: 'case_broker_executive', name: '董监高履职数据', code: 'customerCase:securities:brokerExecutiveData' },
  { id: 'case_ent_foresight', name: '先见AI - 企业版', code: 'customerCase:enterprise:enterpriseForesightAi' },
  { id: 'case_ent_quantnova', name: 'QuantNova数据库 - 商业智能', code: 'customerCase:enterprise:enterpriseQuantnova' }
];

export const ALL_LEVELS_INFO = [
    { 
        level: 'T0', 
        bg: 'bg-slate-200 text-slate-500 border-slate-200', 
        label: 'T0 (游客)', 
        desc: '未完成身份信息填写。请完善公司、职位、姓名等资料以升级权益。' 
    },
    { 
        level: 'T1', 
        bg: 'bg-gradient-to-br from-slate-100 to-slate-300 text-slate-700 border-slate-300', 
        label: 'T1 (白银)', 
        desc: '已完善个人信息。拥有基础SaaS功能访问权限。' 
    },
    { 
        level: 'T2', 
        bg: 'bg-gradient-to-br from-yellow-100 to-amber-200 text-amber-800 border-amber-300 shadow-sm', 
        label: 'T2 (黄金)', 
        desc: '核心用户，拥有多业务线操作权限。' 
    },
    { 
        level: 'T3', 
        bg: 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-white shadow-md shadow-violet-200 border-transparent', 
        label: 'T3 (彩钻)', 
        desc: '战略合作伙伴，全平台高级权限。' 
    }
];

export const GAMES = GAMES_RAW.sort((a, b) => b.avgPlayTime - a.avgPlayTime);

export const CARD_GRADIENTS = [
  'from-violet-600 to-indigo-600',
  'from-blue-600 to-cyan-600',
  'from-emerald-600 to-teal-600',
  'from-rose-600 to-pink-600',
  'from-amber-500 to-orange-600',
  'from-slate-700 to-slate-900',
];

export const getGameIcon = (id: number) => {
  // Particle Storm (ID 1)
  if (id === 1) return <Zap size={14} />;
  
  // Find in GAMES array
  const game = GAMES.find(g => g.gameTypeId === id);
  if (game) {
      return <Gamepad2 size={14} />;
  }
  return <Trophy size={14} />;
};
