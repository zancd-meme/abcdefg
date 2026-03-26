
import React from 'react';
import { MapPin, Mail, Linkedin, Twitter, Globe, ShieldCheck, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0F19] text-slate-400 font-sans relative overflow-hidden pt-20 pb-10 border-t border-slate-800">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
               <span className="text-3xl font-bold text-white tracking-tight font-display">Xer</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              重塑非结构化数据处理的新一代 AI 基础设施。让文档像数据库一样可查询、可计算、可信赖。
            </p>
            <div className="flex items-center space-x-4 pt-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-violet-600 hover:text-white hover:border-violet-500 transition-all"><Linkedin size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all"><Twitter size={18}/></a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"><Globe size={18}/></a>
            </div>
          </div>

          {/* Product Column */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-6 font-display text-lg">产品与技术</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="/#capabilities" className="hover:text-violet-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-violet-400 transition-colors"/> ACE 引擎</a></li>
              <li><a href="/#capabilities" className="hover:text-violet-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-violet-400 transition-colors"/> TAI 可信协议</a></li>
              <li><a href="/#capabilities" className="hover:text-violet-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-violet-400 transition-colors"/> 模组架构</a></li>
              <li><a href="/#products" className="hover:text-violet-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-violet-400 transition-colors"/> 在线体验</a></li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 font-display text-lg">行业解决方案</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-400 transition-colors"/> 金融信贷流水分析</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-400 transition-colors"/> ESG 报告自动披露</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-400 transition-colors"/> IPO 尽调与底稿核查</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><ArrowRight size={14} className="mr-2 text-slate-600 group-hover:text-blue-400 transition-colors"/> 上市公司公告结构化</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold mb-6 font-display text-lg">联系我们</h4>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start group">
                <div className="w-8 h-8 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center mr-3 flex-shrink-0 group-hover:border-violet-500/50 transition-colors">
                  <MapPin size={14} className="text-slate-400 group-hover:text-violet-400 transition-colors"/>
                </div>
                <span className="mt-1.5 group-hover:text-slate-300 transition-colors">上海市徐汇区西岸人工智能中心 A 栋</span>
              </li>
              <li className="flex items-start group">
                <div className="w-8 h-8 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center mr-3 flex-shrink-0 group-hover:border-blue-500/50 transition-colors">
                  <MapPin size={14} className="text-slate-400 group-hover:text-blue-400 transition-colors"/>
                </div>
                <span className="mt-1.5 group-hover:text-slate-300 transition-colors">重庆市两江新区互联网产业园 7 栋</span>
              </li>
              <li className="flex items-center group">
                <div className="w-8 h-8 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center mr-3 flex-shrink-0 group-hover:border-emerald-500/50 transition-colors">
                  <Mail size={14} className="text-slate-400 group-hover:text-emerald-400 transition-colors"/>
                </div>
                <a href="mailto:contact@wenshidt.com" className="hover:text-white transition-colors">contact@wenshidt.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
           {/* Copyright */}
           <div className="text-sm text-slate-500 text-center md:text-left">
              <p>© 2025 QuantNova Tech. All rights reserved.</p>
           </div>

           {/* Certifications */}
           <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center px-4 py-2 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors" title="ISO 27001 Certified">
                 <ShieldCheck size={16} className="text-emerald-500 mr-2"/>
                 <span className="text-xs font-bold text-slate-300 tracking-wider">ISO 27001</span>
              </div>
              <div className="flex items-center px-4 py-2 bg-slate-900/50 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors" title="SOC2 Type II Certified">
                 <ShieldCheck size={16} className="text-blue-500 mr-2"/>
                 <span className="text-xs font-bold text-slate-300 tracking-wider">SOC2 Type II</span>
              </div>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
