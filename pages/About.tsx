import React from 'react';
import { Brain, Lightbulb, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  const timeline = [
    {
      year: '2017',
      title: '产业链项目组起步',
      subtitle: '从项目到“可复制的方法论”',
      description: 'QuantNova 项目组的前身——德勤产业链项目组在这一阶段完成了从“单点交付”向“体系化研究与数据化沉淀”的转变：围绕产业链研究、风险识别与量化分析建立标准化流程，逐步形成可复用的数据资产与分析框架。'
    },
    {
      year: '2021',
      title: '能力平台化',
      subtitle: '从项目组到产品化团队',
      description: '团队在持续交付的基础上，开始把核心能力沉淀为平台与产品：从“研究—指标—模型—场景”链路出发，建设数据与算法底座，推动产业链、财报、信用等方向的能力模块化，形成“数据+模型+咨询”的一体化交付模式。'
    },
    {
      year: '2022',
      title: '产品迭代与市场扩张',
      subtitle: 'SaaS + 咨询的双轮驱动',
      description: '团队形成多条解决方案与产品线组合，强化“快速迭代、深度嵌入业务场景”的打法：以可落地的系统能力承接风控与投研场景需求，在券商、保险、银行等金融机构客户中持续扩大覆盖与复购。'
    },
    {
      year: '2024',
      title: '全面拥抱 AI',
      subtitle: 'QuantNova 品牌与智能化底座',
      description: '在既有数据与场景优势上，团队成立 QuantNova 业务线，目标是用 AI 重构传统研究与风控工作流：把“研究沉淀”变成可调用的智能资产，把“数据与模型”升级为可持续迭代的智能引擎。'
    }
  ];

  const cultures = [
    {
      id: 'ai',
      icon: <Brain className="w-10 h-10 text-white" />,
      title: '强大的 AI 内核',
      subtitle: '以“可解释、可追溯、可落地”为底线',
      color: 'from-violet-600 to-indigo-600',
      points: [
        { title: '自研大模型/AI底座能力', desc: '面向金融与研究场景构建统一的 AI 基础设施。' },
        { title: '全链路架构思维', desc: '从数据治理到模型训练/评估，再到业务应用的闭环。' },
        { title: '产学研协同', desc: '与高校/科研机构保持长期技术合作，转化研究成果。' }
      ]
    },
    {
      id: 'innovation',
      icon: <Lightbulb className="w-10 h-10 text-white" />,
      title: '超强的创新能力',
      subtitle: '用量化思维重塑咨询与产品',
      color: 'from-emerald-500 to-teal-600',
      points: [
        { title: '量化咨询基因', desc: '兼具咨询方法论与量化背景，拆解复杂问题。' },
        { title: '产品原创与场景驱动', desc: '坚持“从真实业务痛点出发”，以业务效果为核心。' },
        { title: '持续研发节奏', desc: '保持稳定的创新产能，转化“研究沉淀”为产品能力。' }
      ]
    },
    {
      id: 'team',
      icon: <Users className="w-10 h-10 text-white" />,
      title: '有战斗力的团队文化',
      subtitle: '高标准、强协作、不形式主义',
      color: 'from-blue-600 to-cyan-600',
      points: [
        { title: '不拘泥形式主义', desc: '以结果与客户价值为导向，减少无效流程。' },
        { title: '主人翁意识', desc: '强调“我负责、我推动、我闭环”。' },
        { title: '在压力下保持包容', desc: '鼓励试错、复盘，把经验变成团队资产。' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-x-hidden">
      
      {/* Hero Section */}
      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400 mb-8 uppercase tracking-wider">
            关于 QuantNova
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 text-slate-900 dark:text-white leading-tight tracking-tight">
            数据 <span className="text-violet-500">×</span> 咨询 <span className="text-emerald-500">×</span> 产品 <span className="text-blue-500">×</span> AI
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed">
            QuantNova 项目组隶属德勤风驭，前身为德勤产业链项目组。我们致力于将“研究沉淀”转化为可调用的智能资产，打造面向金融与研究场景的新一代智能化底座。
          </p>
        </motion.div>
      </div>

      {/* Timeline Section - Editorial Style */}
      <div className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">发展历程</h2>
            <div className="w-20 h-1 bg-violet-600"></div>
          </div>

          <div className="space-y-0">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border-t border-slate-200 dark:border-slate-800 py-16 md:py-20 flex flex-col md:flex-row gap-8 md:gap-20"
              >
                {/* Year - Massive & Bold */}
                <div className="md:w-1/3 flex-shrink-0">
                  <span className="block text-6xl md:text-8xl font-display font-bold text-slate-200 dark:text-slate-800 group-hover:text-violet-600 dark:group-hover:text-violet-500 transition-colors duration-500">
                    {item.year}
                  </span>
                </div>

                {/* Content - Clean & Refined */}
                <div className="md:w-2/3 pt-2 md:pt-4">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
            {/* Closing Border */}
            <div className="border-t border-slate-200 dark:border-slate-800"></div>
          </div>
        </div>
      </div>

      {/* Culture Section - Editorial Style */}
      <div className="pb-24 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">公司文化</h2>
            <div className="w-20 h-1 bg-emerald-500"></div>
            <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-light">
              能力 × 文化 = 最具成长性的品牌
            </p>
          </div>

          <div className="grid grid-cols-1 gap-0">
            {cultures.map((culture, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group border-t border-slate-200 dark:border-slate-800 py-16 md:py-20 flex flex-col md:flex-row gap-8 md:gap-20"
              >
                {/* Left: Icon & Title */}
                <div className="md:w-1/3 flex-shrink-0">
                  <div className="text-slate-300 dark:text-slate-700 mb-6 group-hover:text-emerald-500 transition-colors duration-500">
                    {React.cloneElement(culture.icon as any, { size: 48, strokeWidth: 1 })}
                  </div>
                  <h3 className={`font-display font-bold text-slate-900 dark:text-white mb-2 ${culture.title.length > 8 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'}`}>
                    {culture.title}
                  </h3>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                    {culture.subtitle}
                  </p>
                </div>

                {/* Right: Points */}
                <div className="md:w-2/3 pt-2">
                  <div className="space-y-8">
                    {culture.points.map((point, i) => (
                      <div key={i} className="group/point">
                        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 mr-3 group-hover/point:bg-emerald-500 transition-colors"></span>
                          {point.title}
                        </h4>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed pl-4.5 border-l border-slate-100 dark:border-slate-800">
                          {point.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
            {/* Closing Border */}
            <div className="border-t border-slate-200 dark:border-slate-800"></div>
          </div>
        </div>
      </div>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

