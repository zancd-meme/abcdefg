import React, { useState, useEffect } from 'react';
import { Database, Server, ArrowRight, Mail, CheckCircle2, Shield, Zap, MapPin, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import BusinessModal from '../components/BusinessModal';
import { useLocation, useNavigate } from 'react-router-dom';

// Custom Landmark Icons
const Icons = {
  Shanghai: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M12 2L12 22M8 22L16 22M12 6C14 6 14 8 12 8C10 8 10 6 12 6M7 22L12 12L17 22" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="5" r="2" />
      <circle cx="12" cy="10" r="1.5" />
    </svg>
  ),
  Beijing: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M4 10L12 4L20 10M5 10L5 20L19 20L19 10M2 20L22 20" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="9" y="14" width="6" height="6" />
    </svg>
  ),
  Chongqing: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M4 14C4 14 5 18 12 18C19 18 20 14 20 14M2 10L22 10L20 20L4 20L2 10Z" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 6L8 9M12 5L12 9M17 6L16 9" strokeLinecap="round" />
    </svg>
  ),
  Shenzhen: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9L9 9.01M15 9L15 9.01M9 15L9 15.01M15 15L15 15.01M7 12L17 12M12 7L12 17" strokeLinecap="round" />
    </svg>
  ),
  Guangzhou: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M12 2L12 22M8 22L16 22M8 12C8 12 6 16 6 22M16 12C16 12 18 16 18 22M10 8L14 8L12 2L10 8Z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Xiamen: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M2 16C4 16 5 14 8 14C11 14 12 16 15 16C18 16 19 14 22 14M2 20C4 20 5 18 8 18C11 18 12 20 15 20C18 20 19 18 22 18" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="18" cy="6" r="3" />
      <path d="M10 8L8 5L5 8" />
    </svg>
  )
};

export default function Business() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<'data' | 'system'>('data');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.substring(1));
      if (['data', 'system'].includes(id)) {
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 300);
      }
    }
  }, [location.hash]);

  const handleOpenModal = (type: 'data' | 'system') => {
    setSelectedType(type);
    setIsModalOpen(true);
  };

  const services = [
    {
      id: 'data' as const,
      icon: <Database size={48} strokeWidth={1} />,
      title: '高精度数据采购',
      subtitle: 'Data Service',
      description: '获取经过深度清洗、结构化处理的高价值行业数据。我们提供从原始数据到高阶因子的全链路数据服务，直接赋能您的投研与风控模型。',
      features: [
        { title: '多维覆盖', desc: '产业链、财报、舆情、另类数据' },
        { title: '灵活交付', desc: 'API 实时调用 / 批量离线文件 / 定制化推送' },
        { title: '极速更新', desc: 'T+0 / T+1 级别的数据时效性保障' }
      ],
      action: '获取数据目录'
    },
    {
      id: 'system' as const,
      icon: <Server size={48} strokeWidth={1} />,
      title: '私有化系统部署',
      subtitle: 'System Deployment',
      description: '将 Xer 的核心智能底座部署至您的私有环境。提供从硬件选型、模型微调到系统集成的全链路服务，保障数据绝对安全与业务连续性。',
      features: [
        { title: '绝对安全', desc: '数据不出域，完全本地化的知识库与模型运行环境' },
        { title: '深度定制', desc: '支持基于企业内部数据的模型微调 (Fine-tuning)' },
        { title: '全栈交付', desc: '包含算力硬件、基础软件与应用层的整体解决方案' }
      ],
      action: '咨询部署方案'
    }
  ];

  const offices = [
    { city: '上海', icon: <Icons.Shanghai /> },
    { city: '北京', icon: <Icons.Beijing /> },
    { city: '重庆', icon: <Icons.Chongqing /> },
    { city: '深圳', icon: <Icons.Shenzhen /> },
    { city: '广州', icon: <Icons.Guangzhou /> },
    { city: '厦门', icon: <Icons.Xiamen /> },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-500">
      
      {/* Hero Section - Minimalist */}
      <div id="business-header" className="relative pt-40 pb-24 px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 dark:text-white mb-8 tracking-tighter whitespace-nowrap">
            商业合作
          </h1>
          <div className="w-24 h-1.5 bg-blue-600 mb-8"></div>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl font-light leading-relaxed">
            为专业机构提供金融级的数据资产与智能底座。
          </p>
        </motion.div>
      </div>

      {/* Services Section - Editorial List Style */}
      <div className="pb-24 bg-white dark:bg-black">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-0">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group border-t border-slate-200 dark:border-slate-800 py-20 flex flex-col md:flex-row gap-12 md:gap-24"
              >
                {/* Left: Icon & Title */}
                <div className="md:w-1/3 flex-shrink-0">
                  <div className="text-slate-300 dark:text-slate-700 mb-8 group-hover:text-blue-600 transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-3 tracking-tight whitespace-nowrap">
                    {service.title}
                  </h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-8">
                    {service.subtitle}
                  </p>
                  
                  <button 
                    onClick={() => handleOpenModal(service.id)}
                    className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all group/btn"
                  >
                    {service.action}
                    <ArrowRight size={18} className="transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right: Description & Features */}
                <div className="md:w-2/3 pt-2">
                  <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-12 font-light">
                    {service.description}
                  </p>

                  <div className="space-y-8 mb-12">
                    {service.features.map((feature, i) => (
                      <div key={i} className="group/feature">
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center">
                          <CheckCircle2 size={20} className="text-slate-300 dark:text-slate-700 mr-3 group-hover/feature:text-blue-500 transition-colors" />
                          {feature.title}
                        </h4>
                        <p className="text-slate-500 dark:text-slate-500 pl-8">
                          {feature.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Button */}
                  <button 
                    onClick={() => handleOpenModal(service.id)}
                    className="md:hidden w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {service.action}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
            {/* Closing Border */}
            <div className="border-t border-slate-200 dark:border-slate-800"></div>
          </div>
        </div>
      </div>

      {/* Contact Footer - 3 Column Layout */}
      <div className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900 dark:text-white">开启合作对话</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Left: Email */}
            <div className="bg-white dark:bg-black rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <Mail size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">商务邮箱</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">发送邮件至我们的商务团队</p>
              <a 
                href="mailto:contact@wenshidt.com"
                className="text-lg font-mono font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
              >
                contact@wenshidt.com
              </a>
            </div>

            {/* Center: Enterprise WeChat */}
            <div className="bg-white dark:bg-black rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6">
                <Smartphone size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">企业微信</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">扫描二维码添加商务经理</p>
              {/* QR Code Placeholder */}
              <div className="w-32 h-32 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-700">
                 <span className="text-xs text-slate-400">QR Code</span>
              </div>
            </div>

            {/* Right: Offices */}
            <div className="bg-white dark:bg-black rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-12 h-12 bg-violet-50 dark:bg-violet-900/20 rounded-xl flex items-center justify-center text-violet-600 dark:text-violet-400">
                    <MapPin size={24} />
                 </div>
                 <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">办公地点</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">我们在以下城市设有办公室</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {offices.map((office, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2 group cursor-default">
                    <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 group-hover:bg-violet-50 dark:group-hover:bg-violet-900/30 transition-all duration-300">
                      {office.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{office.city}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      <BusinessModal 
        isOpen={isModalOpen} 
        type={selectedType} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

