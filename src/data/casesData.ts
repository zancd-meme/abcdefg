export interface CaseSolution {
  overview: string;
  steps: string[];
}

export interface Case {
  case_id: string;
  industry: string;
  scenarios: string[];
  type_tag: string;
  case_name: string;
  description: string;
  products_used: string[];
  pain_points: string[];
  solution: CaseSolution;
  demo_url?: string; // Optional link to the system demo
  is_authorized?: boolean; // Mock permission state
  permissionKey?: string;
}

export const casesData: Case[] = [
  // --- 监管 (Regulation) ---
  {
    case_id: "regulator-independent-director",
    industry: "监管",
    scenarios: ["监管科技", "数据治理"],
    type_tag: "数据服务",
    case_name: "独立董事尽职判断数据",
    description: "针对监管机构对上市公司独立董事履职情况的评价需求，构建基于非结构化数据的智能评价体系，实现从定性材料到定量指标的自动化转化。",
    products_used: ["文本数据提取 - xDE", "QuantNova数据库", "文本数据标注 - xDL"],
    pain_points: [
      "尽职材料来源分散，人工汇总成本高",
      "关键事实难以溯源，结论可信度不足",
      "评价口径不统一，难以横向对比"
    ],
    solution: {
      overview: "利用 xDE 提取非结构化材料中的履职事实，构建可追溯的评价数据底座。",
      steps: ["多源文本接入", "关键事实抽取", "证据链绑定"]
    },
    is_authorized: false,
    permissionKey: "customerCase:regulation:regulatorIndependentDirector"
  },

  // --- 政府 (Government) ---
  {
    case_id: "gov-policy-analysis",
    industry: "政府",
    scenarios: ["政策大脑", "知识库"],
    type_tag: "系统服务",
    case_name: "政策分析系统",
    description: "面向政府部门海量政策文件的管理痛点，构建智能化的政策知识库与分析系统，支持跨部门、跨层级的政策穿透式检索与关联分析。",
    products_used: ["文本数据标注 - xDL", "文本数据提取 - xDE", "可信AI数据治理系统 - TAI"],
    pain_points: [
      "政策文本量大，人工解读效率低",
      "标签体系不统一，检索困难",
      "跨部门协同缺乏标准口径"
    ],
    solution: {
      overview: "基于 xDL 构建政策标签体系，实现政策文本的结构化与智能化检索。",
      steps: ["标签体系设计", "智能标注", "知识库构建"]
    },
    demo_url: "/demo/policy",
    is_authorized: true,
    permissionKey: "customerCase:government:govPolicyAnalysis"
  },
  {
    case_id: "gov-industry-insight",
    industry: "政府",
    scenarios: ["产业大脑", "招商引资"],
    type_tag: "系统服务",
    case_name: "产业洞察分析平台",
    description: "整合多源异构的产业数据，为政府提供实时、动态的产业发展全景图，辅助精准招商与产业政策制定。",
    products_used: ["文本数据标注 - xDL", "产业链图谱数据", "QuantNova数据库", "文本数据提取 - xDE"],
    pain_points: [
      "产业信息分散，难以形成完整画像",
      "数据更新滞后，影响决策时效",
      "缺乏结构化沉淀，复用性低"
    ],
    solution: {
      overview: "利用 xDL 对多源产业信息进行结构化标注，支撑实时洞察与分析。",
      steps: ["多源数据汇聚", "要素结构化", "动态画像构建"]
    },
    is_authorized: false,
    permissionKey: "customerCase:government:govIndustryInsight"
  },

  // --- 银行 (Bank) ---
  {
    case_id: "bank-contract-abnormal",
    industry: "银行",
    scenarios: ["智能风控", "合规内控"],
    type_tag: "系统服务",
    case_name: "合同异常条款AI检查",
    description: "针对银行信贷业务中海量合同审核的合规压力，利用 AI 智能识别非标条款与潜在风险点，构建“人机协同”的高效风控防线。",
    products_used: ["合规审核系统 - RAS", "文本数据提取 - xDE", "合同文本生成系统 - xDoc"],
    pain_points: [
      "合同条款复杂，人工审查易漏检",
      "审核标准难以统一执行",
      "缺乏可追溯的审核记录"
    ],
    solution: {
      overview: "部署 RAS 系统，自动化识别合同中的异常条款与风险点。",
      steps: ["条款解析", "规则模型双重检测", "风险报告生成"]
    },
    demo_url: "/demo/ras",
    is_authorized: true,
    permissionKey: "customerCase:bank:bankContractAbnormal"
  },
  {
    case_id: "bank-contract-core",
    industry: "银行",
    scenarios: ["信贷管理", "运营提效"],
    type_tag: "系统服务",
    case_name: "合同核心内容摘取",
    description: "解决银行中后台数据录入繁琐、易出错的问题，自动提取信贷合同中的关键要素（如金额、期限、担保物），实现业务数据的自动化归集。",
    products_used: ["文本数据提取 - xDE", "流水文档AI OCR", "QuantNova数据库"],
    pain_points: [
      "核心要素抽取耗时费力",
      "人工录入错误率高",
      "数据难以结构化入库"
    ],
    solution: {
      overview: "使用 xDE 自动提取合同核心要素，提高录入效率与准确性。",
      steps: ["版面分析", "要素抽取", "结构化输出"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankContractCore"
  },
  {
    case_id: "bank-industry-insight-risk",
    industry: "银行",
    scenarios: ["智能风控", "信贷管理"],
    type_tag: "系统服务",
    case_name: "产业洞察分析平台（风控版）",
    description: "为银行对公业务提供深度的行业风险监测能力，实时捕捉产业链上下游的风险传导信号，辅助贷前调查与贷后预警。",
    products_used: ["文本数据标注 - xDL", "产业链图谱数据", "QuantNova数据库", "文本数据提取 - xDE", "企业初筛系统"],
    pain_points: [
      "行业风险传导路径不清晰",
      "外部风险信息获取滞后",
      "缺乏行业维度的风险画像"
    ],
    solution: {
      overview: "构建产业洞察平台，实时监控行业动态与风险信号。",
      steps: ["行业数据监控", "风险信号识别", "关联影响分析"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankIndustryInsightRisk"
  },
  {
    case_id: "bank-policy-analysis-risk",
    industry: "银行",
    scenarios: ["合规内控", "智能风控"],
    type_tag: "系统服务",
    case_name: "政策分析系统（合规版）",
    description: "自动化采集与解读监管机构发布的最新政策法规，并与银行内部制度进行映射分析，及时发现合规缺口。",
    products_used: ["文本数据标注 - xDL", "文本数据提取 - xDE", "可信AI数据治理系统 - TAI"],
    pain_points: [
      "监管政策更新频繁，合规压力大",
      "政策解读依赖人工经验",
      "合规风险预警不及时"
    ],
    solution: {
      overview: "建立政策分析系统，自动化解读监管要求并预警合规风险。",
      steps: ["监管政策采集", "合规要点拆解", "风险映射"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankPolicyAnalysisRisk"
  },
  {
    case_id: "bank-company-screening",
    industry: "银行",
    scenarios: ["精准营销", "信贷管理"],
    type_tag: "系统服务",
    case_name: "企业初筛系统",
    description: "基于多维企业数据构建智能筛选模型，帮助银行快速从海量企业中锁定符合准入标准的优质潜在客户。",
    products_used: ["QuantNova数据库", "产业链图谱数据", "文本数据提取 - xDE"],
    pain_points: [
      "初筛数据维度单一",
      "批量筛选效率低",
      "潜在风险难以及时发现"
    ],
    solution: {
      overview: "基于 QuantNova 数据库，实现多维度企业初筛与风险排查。",
      steps: ["多维数据整合", "筛选模型构建", "批量初筛"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankCompanyScreening"
  },
  {
    case_id: "bank-chain-analysis",
    industry: "银行",
    scenarios: ["智能风控", "信贷管理"],
    type_tag: "系统服务",
    case_name: "产业链与链上龙头企业分析系统",
    description: "利用知识图谱技术穿透复杂的股权与交易关系，厘清产业链上下游结构，为供应链金融提供精准的风控依据。",
    products_used: ["产业链图谱数据", "QuantNova数据库", "文本数据提取 - xDE"],
    pain_points: [
      "产业链关系复杂，难以穿透",
      "龙头企业风险传导评估难",
      "授信决策缺乏全链条视角"
    ],
    solution: {
      overview: "利用产业链图谱数据，构建全链条风险分析与传导模型。",
      steps: ["图谱构建", "传导路径分析", "综合授信评估"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankChainAnalysis"
  },
  {
    case_id: "bank-foresight-ai",
    industry: "银行",
    scenarios: ["AI治理", "数字化转型"],
    type_tag: "系统服务",
    case_name: "先见AI - 银行版",
    description: "为银行建立可信 AI 治理体系，对 AI 模型的训练数据、输出结果进行全生命周期的质量监控与合规审计。",
    products_used: ["可信AI数据治理系统 - TAI", "文本数据标注 - xDL", "合规审核系统 - RAS"],
    pain_points: [
      "AI 模型输出缺乏可解释性",
      "数据治理流程不规范",
      "模型应用存在合规隐患"
    ],
    solution: {
      overview: "引入 TAI 系统，实现 AI 模型全生命周期的可信治理。",
      steps: ["数据可信评估", "模型可解释性增强", "全链路监控"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankForesightAi"
  },
  {
    case_id: "bank-quantnova-risk",
    industry: "银行",
    scenarios: ["智能风控", "信贷管理"],
    type_tag: "数据服务",
    case_name: "QuantNova数据库 - 风控应用",
    description: "接入 QuantNova 高质量金融数据，补充银行内部数据的不足，提升信用评分卡与风险预警模型的预测精度。",
    products_used: ["QuantNova数据库", "产业链图谱数据", "流水文档AI OCR"],
    pain_points: [
      "外部数据源分散，整合难度大",
      "数据质量参差不齐",
      "缺乏深度加工的金融数据"
    ],
    solution: {
      overview: "接入 QuantNova 数据库，获取高质量、深加工的金融风控数据。",
      steps: ["数据接入", "质量清洗", "风控模型应用"]
    },
    is_authorized: true,
    permissionKey: "customerCase:bank:bankQuantnovaRisk"
  },
  {
    case_id: "bank-industry-insight-marketing",
    industry: "银行",
    scenarios: ["精准营销", "信贷管理"],
    type_tag: "系统服务",
    case_name: "产业洞察分析平台（营销版）",
    description: "通过对产业新闻、招投标信息的实时分析，自动挖掘潜在的信贷需求与营销线索，赋能客户经理精准获客。",
    products_used: ["文本数据标注 - xDL", "QuantNova数据库", "产业链图谱数据", "文本数据提取 - xDE"],
    pain_points: [
      "营销线索获取成本高",
      "客户画像不精准",
      "行业切入点难以把握"
    ],
    solution: {
      overview: "利用产业洞察平台发现潜在商机，精准定位营销目标。",
      steps: ["商机挖掘", "客户画像完善", "营销策略制定"]
    },
    is_authorized: false,
    permissionKey: "customerCase:bank:bankIndustryInsightMarketing"
  },
  {
    case_id: "bank-quantnova-marketing",
    industry: "银行",
    scenarios: ["精准营销", "信贷管理"],
    type_tag: "数据服务",
    case_name: "QuantNova数据库 - 营销应用",
    description: "利用 QuantNova 的企业标签与图谱数据，构建产业链全景图，帮助银行公司业务部精准定位优质企业客户，实现批量获客与精准营销。",
    products_used: ["QuantNova数据库", "产业链图谱数据", "企业初筛系统"],
    pain_points: [
      "优质对公客户挖掘难",
      "产业链上下游关系难以厘清",
      "营销缺乏数据抓手"
    ],
    solution: {
      overview: "依托 QuantNova 数据库，构建产业链白名单，赋能对公业务精准营销。",
      steps: ["产业链梳理", "优质企业筛选", "营销白名单构建"]
    },
    is_authorized: true,
    permissionKey: "customerCase:bank:bankQuantnovaMarketing"
  },

  // --- 券商 (Securities) ---
  {
    case_id: "broker-ocr",
    industry: "券商",
    scenarios: ["智慧投行", "运营提效"],
    type_tag: "系统服务",
    case_name: "流水文档AI OCR",
    description: "针对 IPO 尽调中海量的银行流水、发票单据，提供高精度的 OCR 识别与结构化服务，大幅缩短底稿整理时间。",
    products_used: ["流水文档AI OCR", "文本数据提取 - xDE", "QuantNova数据库"],
    pain_points: [
      "流水文档量大且格式多样",
      "人工录入效率低、易出错",
      "核查工作繁重"
    ],
    solution: {
      overview: "部署 AI OCR 系统，实现流水文档的自动化识别与结构化。",
      steps: ["文档扫描", "智能识别", "结构化输出"]
    },
    demo_url: "/demo/ai-ocr",
    is_authorized: true,
    permissionKey: "customerCase:securities:brokerOcr"
  },
  {
    case_id: "broker-ipo-risk",
    industry: "券商",
    scenarios: ["智慧投行", "合规风控"],
    type_tag: "系统服务",
    case_name: "IPO舆情风险审查系统",
    description: "在 IPO 辅导与发行期间，全网实时监测拟上市企业的负面舆情，利用情感分析技术提前预警声誉风险。",
    products_used: ["文本数据标注 - xDL", "QuantNova数据库", "产业链图谱数据"],
    pain_points: [
      "IPO 期间舆情敏感度高",
      "负面信息监测不全面",
      "风险研判缺乏依据"
    ],
    solution: {
      overview: "构建 IPO 舆情审查系统，全方位监测并预警潜在风险。",
      steps: ["全网舆情监测", "情感倾向分析", "风险报告推送"]
    },
    is_authorized: false,
    permissionKey: "customerCase:securities:brokerIpoRisk"
  },
  {
    case_id: "broker-contract-abnormal",
    industry: "券商",
    scenarios: ["智慧投行", "合规风控"],
    type_tag: "系统服务",
    case_name: "合同异常条款AI检查",
    description: "辅助投行质控部门，对承销保荐协议、债券募集说明书等法律文件进行自动化合规审查，规避法律风险。",
    products_used: ["合规审核系统 - RAS", "合同文本生成系统 - xDoc", "文本数据提取 - xDE"],
    pain_points: [
      "投行合同条款繁杂",
      "合规审核压力大",
      "异常条款难以快速定位"
    ],
    solution: {
      overview: "应用 RAS 系统，智能辅助合同合规审查。",
      steps: ["智能审查", "风险提示", "合规建议"]
    },
    is_authorized: false,
    permissionKey: "customerCase:securities:brokerContractAbnormal"
  },
  {
    case_id: "broker-contract-gen",
    industry: "券商",
    scenarios: ["智慧投行", "运营提效"],
    type_tag: "系统服务",
    case_name: "合同生成系统 - Xer Doc",
    description: "基于标准模板库与业务数据，自动生成招股书章节、尽调报告初稿等标准化文档，释放投行精英的生产力。",
    products_used: ["合同生成系统 - Xer Doc", "文本数据提取 - xDE", "合规审核系统 - RAS"],
    pain_points: [
      "合同起草耗时",
      "模板版本管理混乱",
      "条款引用易出错"
    ],
    solution: {
      overview: "使用 Xer Doc 实现合同的智能化生成与全生命周期管理。",
      steps: ["模板管理", "智能组装", "版本控制"]
    },
    demo_url: "/demo/xdoc",
    is_authorized: true,
    permissionKey: "customerCase:securities:brokerContractGen"
  },
  {
    case_id: "broker-foresight-ai",
    industry: "券商",
    scenarios: ["AI治理", "数字化转型"],
    type_tag: "系统服务",
    case_name: "先见AI - 券商版",
    description: "助力券商构建可信 AI 中台，规范 AI 在智能投顾、量化交易等场景的应用，确保算法合规与数据安全。",
    products_used: ["可信AI数据治理系统 - TAI", "文本数据标注 - xDL", "QuantNova数据库"],
    pain_points: [
      "投行数据分析缺乏统一标准",
      "AI 应用可信度存疑",
      "数据资产管理混乱"
    ],
    solution: {
      overview: "通过 TAI 系统构建投行可信 AI 数据治理体系。",
      steps: ["标准体系建设", "可信评估", "资产化管理"]
    },
    is_authorized: false,
    permissionKey: "customerCase:securities:brokerForesightAi"
  },
  {
    case_id: "broker-quantnova",
    industry: "券商",
    scenarios: ["智能投研", "智慧投行"],
    type_tag: "数据服务",
    case_name: "QuantNova数据库 - 投研应用",
    description: "为券商研究所提供覆盖全市场的深度基本面数据与另类数据，支撑深度行业研究与差异化投资策略。",
    products_used: ["QuantNova数据库", "产业链图谱数据", "文本数据提取 - xDE"],
    pain_points: [
      "投行研究数据获取成本高",
      "数据深度不足",
      "难以支撑深度行业研究"
    ],
    solution: {
      overview: "利用 QuantNova 数据库支持投行深度研究与价值发现。",
      steps: ["深度数据获取", "行业趋势分析", "价值挖掘"]
    },
    is_authorized: true,
    permissionKey: "customerCase:securities:brokerQuantnova"
  },
  {
    case_id: "broker-executive-data",
    industry: "券商",
    scenarios: ["智慧投行", "合规风控"],
    type_tag: "数据服务",
    case_name: "董监高履职数据",
    description: "提供上市公司董监高全维度的履职记录与关联关系数据，辅助投行进行彻底的背景调查与利益冲突审查。",
    products_used: ["文本数据提取 - xDE", "QuantNova数据库", "产业链图谱数据"],
    pain_points: [
      "董监高背景调查困难",
      "履职记录分散",
      "合规风险排查繁琐"
    ],
    solution: {
      overview: "通过 xDE 提取董监高履职数据，辅助背景调查与合规审核。",
      steps: ["数据采集", "履职画像", "合规排查"]
    },
    is_authorized: false,
    permissionKey: "customerCase:securities:brokerExecutiveData"
  },

  // --- 一般企业 (General Enterprise) ---
  {
    case_id: "enterprise-foresight-ai",
    industry: "一般企业",
    scenarios: ["数字化转型", "AI治理"],
    type_tag: "系统服务",
    case_name: "先见AI - 企业版",
    description: "帮助传统企业搭建 AI 基础设施，从数据治理到模型应用，全流程赋能企业智能化升级。",
    products_used: ["可信AI数据治理系统 - TAI", "文本数据标注 - xDL", "合规审核系统 - RAS"],
    pain_points: [
      "企业数字化转型缺乏抓手",
      "数据资产价值未释放",
      "AI 应用落地难"
    ],
    solution: {
      overview: "借助 TAI 系统，加速企业数字化转型与 AI 能力建设。",
      steps: ["数据治理", "AI 场景赋能", "价值闭环"]
    },
    is_authorized: false,
    permissionKey: "customerCase:enterprise:enterpriseForesightAi"
  },
  {
    case_id: "enterprise-quantnova",
    industry: "一般企业",
    scenarios: ["商业智能", "战略规划"],
    type_tag: "数据服务",
    case_name: "QuantNova数据库 - 商业智能",
    description: "为企业战略部门提供宏观经济、行业趋势与竞品情报数据，辅助企业制定科学的发展战略与市场策略。",
    products_used: ["QuantNova数据库", "产业链图谱数据", "文本数据提取 - xDE"],
    pain_points: [
      "市场竞争情报获取滞后",
      "产业趋势判断缺乏数据",
      "战略决策依据不足"
    ],
    solution: {
      overview: "利用 QuantNova 数据库，洞察产业趋势，辅助战略决策。",
      steps: ["情报监测", "趋势分析", "决策支持"]
    },
    is_authorized: true,
    permissionKey: "customerCase:enterprise:enterpriseQuantnova"
  }
];
