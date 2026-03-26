import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../src/data/productsData';
import { ArrowLeft, CheckCircle2, ChevronRight, Send } from 'lucide-react';
import Architecture from '../components/Architecture';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const product = productsData.find(p => p.short_name.toLowerCase() === id?.toLowerCase());

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    requirement: '',
    contact: ''
  });

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">产品未找到</h2>
        <button onClick={() => navigate('/#products')} className="text-violet-600 hover:underline">
          返回产品列表
        </button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('需求已提交，我们会尽快与您联系！');
    setFormData({ name: '', company: '', requirement: '', contact: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/#products')}
          className="flex items-center text-sm font-medium text-slate-500 hover:text-violet-600 mb-8 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          返回产品列表
        </button>

        {/* Header Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{product.product_name}</h1>
                <span className="px-3 py-1 bg-violet-100 text-violet-700 text-xs font-bold rounded-full">
                  {product.tag}
                </span>
              </div>
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
                {product.value_proposition}
              </p>
            </div>
            
            <div className="flex flex-col gap-3 min-w-[160px]">
              {product.ctas.map((cta, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const disabledProducts = [
                      'product:xDe',
                      'product:xDL',
                      'product:AIOCR',
                      'product:xDoc',
                      'product:QuantNova',
                      'product:xSCMD'
                    ];
                    if (product.permissionKey && disabledProducts.includes(product.permissionKey)) {
                      window.dispatchEvent(new CustomEvent('xer-toast', {
                        detail: {
                          type: 'warning',
                          title: 'SYSTEM NOTIFICATION',
                          message: '系统正在建设中，敬请期待！'
                        }
                      }));
                      return;
                    }
                    if (cta.route.endsWith('.html')) {
                      window.open(cta.route, '_blank');
                      return;
                    }
                    navigate(cta.route);
                  }}
                  className={`w-full py-3 px-6 rounded-xl text-sm font-bold transition-all flex items-center justify-center ${
                    i === 0 
                      ? 'bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cta.label}
                  {i === 0 && <ChevronRight size={16} className="ml-1" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Content (Left) */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Scenarios */}
            {product.scenarios && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                  <div className="w-1.5 h-6 bg-violet-500 rounded-full mr-3"></div>
                  适用场景
                </h2>
                <ul className="space-y-4">
                  {product.scenarios.map((scenario, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 size={20} className="text-emerald-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 leading-relaxed">{scenario}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Features */}
            {product.features && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                  <div className="w-1.5 h-6 bg-blue-500 rounded-full mr-3"></div>
                  核心能力与功能
                </h2>
                <div className="grid gap-4">
                  {product.features.map((feature, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-slate-700">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-8">
            
            {/* Service Mode */}
            {product.service_mode && (
              <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-lg">
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <div className="w-1.5 h-5 bg-violet-400 rounded-full mr-2"></div>
                  服务与交付方式
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {product.service_mode}
                </p>
              </div>
            )}

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">获取专属方案</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input 
                    type="text" 
                    placeholder="姓名" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="公司名称" 
                    required
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="手机号 / 邮箱" 
                    required
                    value={formData.contact}
                    onChange={e => setFormData({...formData, contact: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="简述您的业务需求..." 
                    rows={3}
                    value={formData.requirement}
                    onChange={e => setFormData({...formData, requirement: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-bold hover:bg-slate-800 transition-colors flex items-center justify-center"
                >
                  提交需求 <Send size={14} className="ml-2" />
                </button>
              </form>
            </div>

          </div>
        </div>

      </div>

      {/* Architecture for 三层模组 */}
      {product.short_name === '三层模组' && (
        <div className="mt-16">
          <Architecture />
        </div>
      )}
    </div>
  );
}
