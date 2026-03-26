import React, { useState, useRef, useEffect } from 'react';
import { analyzeIndicatorWithGemini, AceAnalysisResult } from '../services/geminiService';
import { Loader2, ArrowRight, CheckCircle2, AlertCircle, Terminal, Cpu, Sparkles, ScanSearch, Library, Database, Layers, Wand2, ShieldCheck, FileJson } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useData } from '../contexts/DataContext';

const InteractiveDemo: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AceAnalysisResult | null>(null);
  const [elapsed, setElapsed] = useState("0.00");
  const [activeStep, setActiveStep] = useState(0);
  const [isLocalMatch, setIsLocalMatch] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { customIndicators } = useData();

  const processSteps = [
    { icon: <ScanSearch size={18} />, label: "Semantic Analysis" },
    { icon: <Library size={18} />, label: "Xer Knowledge Base" },
    { icon: <Database size={18} />, label: "L1 Data Mining" },
    { icon: <Layers size={18} />, label: "L2 Data Mining" },
    { icon: <Wand2 size={18} />, label: "Info Enhancement" },
    { icon: <Sparkles size={18} />, label: "Semantic Enhancement" },
    { icon: <ShieldCheck size={18} />, label: "TAI Verification" },
    { icon: <FileJson size={18} />, label: "JSON Output" },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    const particleCount = Math.floor((width * height) / 10000);
    const connectionDistance = 140;
    const mouseDistance = 200;
    interface Particle { x: number; y: number; vx: number; vy: number; size: number; color: string; baseX: number; baseY: number; }
    const particles: Particle[] = [];
    const mouse = { x: -1000, y: -1000 };
    const createParticle = (): Particle => {
      const isViolet = Math.random() > 0.5;
      return { x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, size: Math.random() * 2 + 1, color: isViolet ? '124, 61, 255' : '59, 130, 246', baseX: 0, baseY: 0 };
    };
    const init = () => { particles.length = 0; for (let i = 0; i < particleCount; i++) particles.push(createParticle()); };
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        const dx = mouse.x - p.x, dy = mouse.y - p.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouseDistance) {
          const force = (mouseDistance - dist) / mouseDistance, angle = Math.atan2(dy, dx);
          p.x -= Math.cos(angle) * force * 2; p.y -= Math.sin(angle) * force * 2;
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.8)`; ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx2 = p.x - p2.x, dy2 = p.y - p2.y, dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          if (dist2 < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${p.color}, ${(1 - dist2 / connectionDistance) * 0.15})`;
            ctx.lineWidth = 0.5; ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };
    init();
    const animId = requestAnimationFrame(animate);
    const handleResize = () => { width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth; height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight; init(); };
    const handleMouseMove = (e: MouseEvent) => { const rect = canvas.getBoundingClientRect(); mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; };
    const handleMouseLeave = () => { mouse.x = -1000; mouse.y = -1000; };
    const handleClick = () => {
      particles.forEach(p => {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 300) { const angle = Math.atan2(dy, dx); p.vx += Math.cos(angle) * 2; p.vy += Math.sin(angle) * 2; }
      });
    };
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true); setResult(null); setElapsed("0.00"); setActiveStep(0); setIsLocalMatch(false);
    const startTime = Date.now();
    const timerInterval = setInterval(() => setElapsed(((Date.now() - startTime) / 1000).toFixed(2)), 50);
    const stepDuration = 3000 / processSteps.length;
    const stepInterval = setInterval(() => setActiveStep(prev => prev < processSteps.length - 1 ? prev + 1 : prev), stepDuration);
    try {
      const trimmedInput = input.trim();
      let data: AceAnalysisResult | undefined;
      if (customIndicators.has(trimmedInput)) {
        data = customIndicators.get(trimmedInput);
        setIsLocalMatch(true);
      } else {
        data = await analyzeIndicatorWithGemini(input);
      }
      const elapsedMs = Date.now() - startTime;
      if (elapsedMs < 3000) await new Promise(r => setTimeout(r, 3000 - elapsedMs));
      setResult(data || null);
    } catch (e) { console.error(e); } finally {
      clearInterval(timerInterval); clearInterval(stepInterval); setLoading(false);
      setActiveStep(processSteps.length);
    }
  };

  const suggestionCategories = [
    { name: "财务指标", items: ["研发费用投入", "流动比率", "净资产收益率"] },
    { name: "ESG 指标", items: ["温室气体排放总量", "循环用水量", "员工流失率"] },
    { name: "风控合规", items: ["投资限制", "终止情况", "成立所需材料"] }
  ];

  return (
    <section id="demo" className="py-24 bg-[#0B0F19] relative overflow-hidden text-white">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-auto z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-transparent to-[#0B0F19] pointer-events-none z-0 opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#0B0F19_100%)] pointer-events-none z-0 opacity-80" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
        <ScrollReveal direction="up">
          <div className="mb-12 text-center md:text-left pointer-events-auto">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20 mb-4 animate-fade-in shadow-[0_0_15px_rgba(124,61,255,0.2)]">
              <Sparkles size={12} className="mr-1" /> ACE 描述生成模拟器
            </span>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">亲身体验 <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-blue-400">ACE 引擎</span></h2>
            <p className="text-slate-400 max-w-2xl">输入一个模糊的财务或业务指标，见证 Xer 如何将其转化为机器可执行的 "三段式描述"。</p>
          </div>
        </ScrollReveal>

        <div className="flex flex-col lg:flex-row gap-8 items-start pointer-events-auto">
          <div className="w-full lg:w-1/3 space-y-6">
            <ScrollReveal direction="left" delay={100}>
              <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-slate-800 relative overflow-hidden group">
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-violet-500/20 rounded-2xl transition-colors pointer-events-none"></div>
                <label className="block text-sm font-medium text-slate-300 mb-2">输入指标名称</label>
                <div className="relative mb-6">
                  <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="例如：温室气体排放总量"
                    className="w-full px-4 py-3 bg-black/40 border border-slate-700 rounded-xl focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 outline-none transition-all text-white placeholder-slate-600"
                    onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()} />
                </div>
                <button onClick={handleAnalyze} disabled={loading || !input.trim()}
                  className={`group w-full relative overflow-hidden rounded-xl p-[1px] focus:outline-none ${!input.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'} transition-all duration-300`}>
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-500 to-blue-600 animate-gradient-xy" />
                  <div className="relative bg-slate-900 text-white px-6 py-3 rounded-xl flex items-center justify-center space-x-2 h-full w-full border border-transparent">
                    {loading ? (<><Loader2 className="animate-spin text-violet-400" size={20} /><span className="font-medium tracking-wide text-sm">ACE 正在计算...</span></>) : (<><Cpu className="text-violet-400 group-hover:text-white transition-colors" size={20} /><span className="font-medium tracking-wide text-sm">启动解析</span><ArrowRight className="text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" size={18} /></>)}
                  </div>
                </button>
                <div className="mt-6">
                  <p className="text-xs text-slate-500 mb-3 uppercase tracking-wider font-semibold">尝试以下示例：</p>
                  <div className="space-y-4">
                    {suggestionCategories.map((cat, idx) => (
                      <div key={idx}>
                        <span className="text-[10px] font-semibold text-slate-500 mb-1.5 block">{cat.name}</span>
                        <div className="flex flex-wrap gap-2">
                          {cat.items.map(s => (
                            <button key={s} onClick={() => setInput(s)} className="px-2.5 py-1 text-[11px] bg-slate-800/50 text-slate-400 rounded-lg hover:bg-violet-600 hover:text-white transition-all border border-slate-700 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/20">{s}</button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={200}>
              <div className="hidden lg:block bg-gradient-to-br from-[#1e1b4b] to-[#172554] p-6 rounded-2xl text-white shadow-lg backdrop-blur-md border border-white/5">
                <h4 className="font-bold text-base mb-2 flex items-center text-violet-200"><Terminal size={16} className="mr-2"/> 核心原理</h4>
                <p className="text-xs text-slate-300 leading-relaxed opacity-80">模糊的指标定义是 AI 产生幻觉的根源。通过 ACE 架构，我们将人类的“默会知识”显性化，让 AI 拥有专家的判断逻辑。</p>
              </div>
            </ScrollReveal>
          </div>

          <div className="w-full lg:w-2/3 min-h-[400px]">
            {loading && (
              <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl p-8 shadow-2xl border border-slate-800 h-full flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-center border-b border-slate-800/50 pb-6 mb-8 relative z-10">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-violet-500 animate-pulse"></div>
                    <span className="text-violet-400 font-bold tracking-widest text-xs uppercase">ACE Engine Active</span>
                  </div>
                  <div className="font-mono text-xs text-slate-500">ELAPSED: <span className="text-white">{elapsed}s</span></div>
                </div>
                <div className="flex-grow flex flex-col justify-center relative z-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-y-12 relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>
                    {processSteps.map((step, index) => {
                      const isActive = index === activeStep;
                      const isCompleted = index < activeStep;
                      return (
                        <div key={index} className={`relative z-10 flex flex-col items-center transition-all duration-300 ${isActive ? 'scale-105' : 'opacity-40'}`}>
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 border-2 transition-all duration-300 ${isActive || isCompleted ? 'bg-violet-900/50 border-violet-500 text-violet-300 shadow-[0_0_15px_rgba(139,92,246,0.3)]' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>{step.icon}</div>
                          <span className={`text-[10px] font-bold uppercase tracking-wider text-center max-w-[80px] ${isActive || isCompleted ? 'text-violet-300' : 'text-slate-600'}`}>{step.label}</span>
                          {isActive && <div className="absolute top-0 w-12 h-12 rounded-xl border-2 border-violet-500 animate-ping opacity-50"></div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="mt-8 text-center">
                  <p className="text-xs font-mono text-slate-400 animate-pulse">{activeStep < processSteps.length ? `>> Executing: ${processSteps[activeStep].label}...` : ">> Finalizing Output..."}</p>
                </div>
              </div>
            )}

            {!loading && !result && (
              <ScrollReveal direction="up" enableZoom delay={300} className="h-full">
                <div className="h-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 backdrop-blur-sm p-8 text-center group hover:border-violet-500/30 transition-colors">
                  <div className="w-20 h-20 rounded-full bg-slate-800/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner border border-slate-700">
                    <Cpu size={36} className="text-slate-500 group-hover:text-violet-400 transition-colors"/>
                  </div>
                  <span className="text-slate-400 font-medium text-base">System Ready</span>
                  <span className="text-slate-600 text-sm mt-2">Awaiting command input...</span>
                </div>
              </ScrollReveal>
            )}

            {result && (
              <div className="space-y-4 animate-enter relative">
                {isLocalMatch && (
                  <div className="absolute top-0 right-0 z-20">
                    <span className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded text-[10px] font-bold border border-emerald-500/30 flex items-center">
                      <Database size={10} className="mr-1" /> 已匹配知识库 (Knowledge Base Hit)
                    </span>
                  </div>
                )}
                <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-lg border-l-4 border-blue-500 transition-all hover:bg-slate-800/60 hover:translate-x-1 border-t border-r border-b border-slate-800/50">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="bg-blue-900/30 text-blue-300 border border-blue-500/30 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">01 原始描述</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Definition</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-light text-sm">{result.originalDescription}</p>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-lg border-l-4 border-violet-500 transition-all hover:bg-slate-800/60 hover:translate-x-1 delay-100 animate-enter-up border-t border-r border-b border-slate-800/50">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="bg-violet-900/30 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">02 增强描述</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Logic & Extraction</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-light text-sm">{result.enhancedDescription}</p>
                </div>
                <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl shadow-lg border-l-4 border-emerald-500 transition-all hover:bg-slate-800/60 hover:translate-x-1 delay-200 animate-enter-up border-t border-r border-b border-slate-800/50">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="bg-emerald-900/30 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider">03 正反样例</span>
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest">Validation</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-950/30 p-4 rounded-xl border border-emerald-900/50">
                      <div className="flex items-center text-emerald-500 mb-2 space-x-2"><CheckCircle2 size={14} /><span className="text-[10px] font-bold tracking-widest uppercase">Positive</span></div>
                      <p className="text-xs text-slate-400 leading-relaxed">{result.examples?.positive || "暂无正面样例"}</p>
                    </div>
                    <div className="bg-red-950/30 p-4 rounded-xl border border-red-900/50">
                      <div className="flex items-center text-red-500 mb-2 space-x-2"><AlertCircle size={14} /><span className="text-[10px] font-bold tracking-widest uppercase">Negative</span></div>
                      <p className="text-xs text-slate-400 leading-relaxed">{result.examples?.negative || "暂无反面样例"}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        .animate-gradient-xy { background-size: 200% 200%; animation: gradient-xy 3s ease infinite; }
        @keyframes gradient-xy { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-enter-up { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes slideUpFade { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </section>
  );
};

export default InteractiveDemo;
