import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { casesData } from '../src/data/casesData';
import { 
  ArrowRight, 
  Briefcase, 
  Landmark, 
  Building, 
  Factory, 
  Shield, 
  Database, 
  Zap, 
  Filter, 
  Search,
  ChevronRight,
  FileText,
  Cpu,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const INDUSTRIES = [
  { id: '银行', name: 'BANKING', label: '银行', icon: <Landmark size={18} />, desc: 'Risk & Marketing Intelligence' },
  { id: '券商', name: 'SECURITIES', label: '券商', icon: <Briefcase size={18} />, desc: 'IB Automation & Compliance' },
  { id: '监管', name: 'REGULATION', label: '监管', icon: <Shield size={18} />, desc: 'Supervision & Evaluation' },
  { id: '政府', name: 'GOVERNMENT', label: '政府', icon: <Building size={18} />, desc: 'Policy & Industry Insight' },
  { id: '一般企业', name: 'ENTERPRISE', label: '一般企业', icon: <Factory size={18} />, desc: 'Digital Transformation' }
];

export default function Cases() {
  const navigate = useNavigate();
  const [activeIndustry, setActiveIndustry] = useState<string>(INDUSTRIES[0].id);
  const [activeScenario, setActiveScenario] = useState<string | null>(null);

  // 1. Get Scenarios for the active industry
  const availableScenarios = useMemo(() => {
    if (!activeIndustry) return [];
    const scenarios = new Set<string>();
    casesData
      .filter(c => c.industry === activeIndustry)
      .forEach(c => c.scenarios.forEach(s => scenarios.add(s)));
    return Array.from(scenarios);
  }, [activeIndustry]);

  // 2. Filter Cases
  const filteredCases = useMemo(() => {
    if (!activeIndustry) return [];
    let cases = casesData.filter(c => c.industry === activeIndustry);
    if (activeScenario) {
      cases = cases.filter(c => c.scenarios.includes(activeScenario));
    }
    return cases;
  }, [activeIndustry, activeScenario]);

  // Auto-select first scenario when industry changes
  useEffect(() => {
    if (availableScenarios.length > 0) {
       setActiveScenario(availableScenarios[0]);
    } else {
       setActiveScenario(null);
    }
  }, [activeIndustry, availableScenarios]);

  return (
    <div className="bg-[#F8F9FA] dark:bg-[#050505] min-h-screen pt-20 pb-20 relative overflow-hidden transition-colors duration-500 font-sans flex flex-col">
      
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-10" 
        style={{ 
          backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', 
          backgroundSize: '32px 32px' 
        }}
      ></div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8 relative z-10 mt-8">
        
        {/* LEFT SIDEBAR: Sector Intelligence */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-24">
            <div className="mb-6 px-2">
              <h2 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">Sector Intelligence</h2>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">客户案例</h1>
            </div>

            <div className="space-y-2">
              {INDUSTRIES.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => setActiveIndustry(ind.id)}
                  className={`
                    w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all duration-200 group relative overflow-hidden
                    ${activeIndustry === ind.id 
                      ? 'bg-white dark:bg-white/10 text-violet-600 dark:text-white shadow-sm ring-1 ring-slate-200 dark:ring-white/10' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}
                  `}
                >
                  {/* Active Indicator */}
                  {activeIndustry === ind.id && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-violet-600 dark:bg-violet-500"
                    />
                  )}

                  <div className={`
                    p-2 rounded-lg transition-colors
                    ${activeIndustry === ind.id ? 'bg-violet-50 dark:bg-white/10' : 'bg-slate-100 dark:bg-white/5 group-hover:bg-white dark:group-hover:bg-white/10'}
                  `}>
                    {ind.icon}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{ind.label}</div>
                    <div className="text-[10px] font-mono opacity-60 uppercase tracking-wider">{ind.name}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT: Case Files */}
        <div className="flex-1 min-w-0">
          
          {/* Top Bar: Scenario Filter */}
          <div className="mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 mr-2 flex-shrink-0">
                <Filter size={14} />
              </div>
              {availableScenarios.map(scenario => (
                <button
                  key={scenario}
                  onClick={() => setActiveScenario(scenario)}
                  className={`
                    whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border
                    ${activeScenario === scenario 
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white' 
                      : 'bg-transparent text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'}
                  `}
                >
                  {scenario}
                </button>
              ))}
            </div>
          </div>

          {/* Case List */}
          <div className="space-y-4">
            <AnimatePresence mode='popLayout'>
              {filteredCases.map((caseItem, idx) => (
                <motion.div
                  layout
                  key={caseItem.case_id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  onClick={() => navigate(`/cases/${caseItem.case_id}`)}
                  className="group relative bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-slate-800 hover:border-violet-500 dark:hover:border-violet-500 rounded-2xl p-6 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <div className="flex flex-col sm:flex-row gap-6">
                    
                    {/* Icon Box */}
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-violet-600 group-hover:bg-violet-50 dark:group-hover:bg-violet-900/20 transition-all duration-300">
                        {caseItem.type_tag.includes('数据') ? <Database size={24} /> : <Cpu size={24} />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-mono text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20 px-2 py-0.5 rounded border border-violet-100 dark:border-violet-900/30">
                          {caseItem.type_tag}
                        </span>
                        <span className="text-xs font-mono text-slate-400">ID: {caseItem.case_id.split('-').pop()?.toUpperCase()}</span>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {caseItem.case_name}
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">
                        {caseItem.description}
                      </p>

                      <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4">
                        {caseItem.products_used.map((prod, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded-md">
                            <Layers size={12} className="text-slate-400" />
                            {prod}
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mt-1">
                        <div className="flex items-start gap-2">
                          <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0"></div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                            {caseItem.pain_points[0]}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Arrow (Desktop) */}
                    <div className="hidden sm:flex items-center justify-center w-10 text-slate-300 group-hover:text-violet-600 transition-colors transform group-hover:translate-x-1 duration-300">
                      <ChevronRight size={24} />
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {filteredCases.length === 0 && (
              <div className="text-center py-20 text-slate-400">
                <Search size={48} className="mx-auto mb-4 opacity-20" />
                <p>No cases found for this scenario.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
