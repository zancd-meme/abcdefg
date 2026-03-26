export interface CTA {
  label: string;
  route: string;
}

export interface Product {
  category: string;
  product_name: string;
  short_name: string;
  tag: string;
  intro_style: string;
  ctas: CTA[];
  value_proposition?: string;
  scenarios?: string[];
  service_mode?: string;
  features?: string[];
  permissionKey?: string;
}

export const productsData: Product[] = [
  {
    category: "系统产品",
    product_name: "文本数据提取 - xDE",
    short_name: "xDE",
    tag: "产品（主）",
    intro_style: "服务方式：SaaS / 私有化部署\n内容介绍：基于大模型的非结构化文档高精度信息抽取与结构化系统。",
    ctas: [
      { label: "进入 Demo", route: "/demo/xde" },
      { label: "预约演示", route: "/business?intent=buy_system&product=xde" }
    ],
    value_proposition: "将海量非结构化文档转化为高精度结构化数据，释放数据资产价值。",
    scenarios: [
      "金融研报与公告的关键指标提取",
      "复杂合同条款的比对与要素抽取",
      "招股书与财务报表的自动化解析"
    ],
    service_mode: "支持 SaaS API 调用及本地化私有部署，按调用量或节点授权计费。",
    features: [
      "支持 PDF、Word、图片等多模态文档解析",
      "内置金融、法律等垂直领域专家知识库",
      "抽取准确率高达 95% 以上，支持人工校验闭环"
    ],
    permissionKey: "product:xDe"
  },
  {
    category: "系统产品",
    product_name: "文本数据标注 - xDL",
    short_name: "xDL",
    tag: "产品（主）",
    intro_style: "服务方式：SaaS / 私有化部署\n内容介绍：面向大模型微调与评测的专业级文本数据标注平台。",
    ctas: [
      { label: "进入 Demo", route: "/demo/xdl" },
      { label: "预约演示", route: "/business?intent=buy_system&product=xdl" }
    ],
    value_proposition: "提升数据标注效率与质量，为大模型训练提供高质量燃料。",
    scenarios: [
      "大语言模型 SFT 指令微调数据构建",
      "RLHF 人类反馈强化学习数据标注",
      "垂直领域知识图谱实体关系标注"
    ],
    service_mode: "提供 SaaS 平台订阅及私有化部署，支持定制化标注服务外包。",
    features: [
      "支持 NER、文本分类、问答对等多种标注模板",
      "AI 预标注辅助，提升人工标注效率 300%",
      "完善的质量控制与多人协同审核机制"
    ],
    permissionKey: "product:xDL"
  },
  {
    category: "系统产品",
    product_name: "合规审核系统 - RAS",
    short_name: "RAS",
    tag: "产品（主）",
    intro_style: "服务方式：SaaS / 私有化部署\n内容介绍：基于规则引擎与大模型的智能合规与风控审核系统。",
    ctas: [
      { label: "进入 Demo", route: "/RAS.html" },
      { label: "预约演示", route: "/business?intent=buy_system&product=ras" }
    ],
    value_proposition: "自动化拦截违规风险，提升业务合规审核效率与准确性。",
    scenarios: [
      "金融营销宣传物料合规性审查",
      "信贷审批材料真实性与一致性校验",
      "企业内部规章制度执行情况审计"
    ],
    service_mode: "支持 SaaS 订阅及私有化部署，提供行业合规规则包定期更新。",
    features: [
      "内置数千条金融/广告法合规规则库",
      "大模型语义理解，精准识别隐性违规风险",
      "自动生成合规审查报告与修改建议"
    ],
    permissionKey: "product:RAS"
  },
  {
    category: "系统产品",
    product_name: "流水文档处理系统 - AI OCR",
    short_name: "AI OCR",
    tag: "产品（辅）",
    intro_style: "服务方式：API / 私有化部署\n内容介绍：针对复杂版面与手写体的下一代智能 OCR 识别引擎。",
    ctas: [
      { label: "进入 Demo", route: "/demo/ai-ocr" },
      { label: "预约演示", route: "/business?intent=buy_system&product=ai-ocr" }
    ],
    value_proposition: "精准还原复杂文档版面，实现纸质资产的高效数字化。",
    scenarios: [
      "银行流水、发票、单据的批量识别与录入",
      "复杂表格、印章、手写签名的精准提取",
      "历史档案与纸质卷宗的数字化归档"
    ],
    service_mode: "提供标准 API 接口调用及本地化部署，按调用次数计费。",
    features: [
      "支持复杂表格还原与跨页表格合并",
      "抗干扰能力强，适应模糊、倾斜、水印等场景",
      "支持多语种及手写体高精度识别"
    ],
    permissionKey: "product:AIOCR"
  },
  {
    category: "系统产品",
    product_name: "合同文本生成系统 - xDoc",
    short_name: "xDoc",
    tag: "产品（辅）",
    intro_style: "服务方式：SaaS / 私有化部署\n内容介绍：基于大模型的智能合同与公文自动化起草系统。",
    ctas: [
      { label: "进入 Demo", route: "/demo/xdoc" },
      { label: "预约演示", route: "/business?intent=buy_system&product=xdoc" }
    ],
    value_proposition: "规范文本起草流程，降低法律风险，提升文书撰写效率。",
    scenarios: [
      "标准商业合同、采购协议的自动化生成",
      "企业内部公文、通知、报告的智能起草",
      "基于历史模板的个性化条款推荐"
    ],
    service_mode: "支持 SaaS 订阅及私有化部署，可对接企业现有 OA/ERP 系统。",
    features: [
      "支持基于表单填写的合同一键生成",
      "内置权威法律条款库，智能提示风险漏洞",
      "支持多人协同编辑与版本历史追溯"
    ],
    permissionKey: "product:xDoc"
  },
  {
    category: "数据产品",
    product_name: "QuantNova 数据库",
    short_name: "QuantNova",
    tag: "数据",
    intro_style: "服务方式：数据订阅 / API 接入\n内容介绍：覆盖全市场的高质量、结构化金融与商业数据库。",
    ctas: [
      { label: "查看数据目录", "route": "/data/quantnova/catalog" },
      { label: "联系购买", "route": "/business?intent=buy_data&product=quantnova" }
    ],
    value_proposition: "提供开箱即用的高质量结构化数据，加速量化投研与商业分析。",
    scenarios: [
      "量化投资策略的回测与实盘交易信号",
      "宏观经济与行业基本面深度分析",
      "企业信用风险评估与尽职调查"
    ],
    service_mode: "提供数据包下载、API 接口调用及数据库直连等多种交付方式。",
    features: [
      "覆盖 A 股、港股、美股及宏观、行业等多维数据",
      "T+0 实时更新与严格的数据清洗校验流程",
      "提供详尽的数据字典与技术支持服务"
    ],
    permissionKey: "product:QuantNova"
  },
  {
    category: "数据产品",
    product_name: "产业链图谱数据",
    short_name: "产业链图谱",
    tag: "数据",
    intro_style: "服务方式：数据订阅 / API 接入\n内容介绍：深度挖掘企业间上下游关系与股权结构的知识图谱数据。",
    ctas: [
      { label: "查看数据目录", "route": "/data/industry-graph/catalog" },
      { label: "联系购买", "route": "/business?intent=buy_data&product=industry-graph" }
    ],
    value_proposition: "洞察产业全貌，发现潜在商业机会与隐性风险传导路径。",
    scenarios: [
      "银行对公信贷的关联风险排查与供应链金融",
      "政府招商引资的产业强链补链分析",
      "私募股权投资的行业赛道扫描与标的挖掘"
    ],
    service_mode: "提供图谱数据包、API 接口及可视化图谱分析平台账号。",
    features: [
      "包含数千万实体与数亿条关系边",
      "支持多跳关系查询与隐性关联路径发现",
      "结合大模型实现图谱的动态更新与事件推理"
    ],
    permissionKey: "product:xSCMD"
  },
  {
    category: "模组工具",
    product_name: "三层模组介绍",
    short_name: "三层模组",
    tag: "工具",
    intro_style: "服务方式：API / SDK 接入\n内容介绍：提供基础、通用、场景三层 AI 原子能力模组，支持灵活调用。",
    ctas: [
      { label: "查看模组能力", "route": "/tools/modules" },
      { label: "进入工具 Demo", "route": "/demo/modules" }
    ],
    value_proposition: "像搭积木一样构建 AI 应用，大幅降低 AI 技术落地门槛与成本。",
    scenarios: [
      "企业内部 IT 系统的 AI 能力快速集成",
      "创新型 AI 原生应用的敏捷开发与试错",
      "特定业务场景下的定制化 AI 流程编排"
    ],
    service_mode: "提供标准 API 接口及多语言 SDK，按调用量阶梯计费。",
    features: [
      "包含 OCR、NER、文本比对、向量检索等数十种原子能力",
      "支持可视化流程编排，零代码构建复杂 AI 工作流",
      "高可用架构设计，保障企业级 SLA"
    ],
    permissionKey: "product:xMI"
  }
];
