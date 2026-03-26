import React, { useState, useEffect, useRef } from 'react';
import { 
  Layers, Box, Cpu, FileText, Database, Shield, Search, Zap, Globe, Filter, Image, Table, 
  RefreshCw, AlertTriangle, Languages, Highlighter, GitMerge, FileCheck, Brain, Network, 
  ScanLine, FileJson, UserCheck, X, ArrowRight, Play, Upload, Code, Check, Sparkles, Wand2, 
  Terminal, Server, Share2, FileCode, Lock, BarChart, ChevronRight, Split, Fingerprint, 
  Workflow, CheckCircle2, Megaphone, Factory, PenTool, LayoutTemplate, Gavel, GitPullRequest, 
  Radar, TrendingDown, Building, FileWarning, Scale, Calculator, Calendar, Coins, Briefcase 
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// --- Types ---
interface ModuleContent {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  visual: React.ReactNode;
  features: string[];
  specs: { label: string; value: string; highlight?: boolean }[];
}

// --- Visualizer Components ---

const OCRVisualizer = () => (
  <div className="relative w-full h-full min-h-[240px] bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex shadow-inner">
    {/* Left: Raw Image */}
    <div className="w-1/2 p-4 relative border-r border-slate-200 bg-white">
      <div className="absolute top-2 left-2 bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded z-10">Raw Input</div>
      <div className="mt-6 space-y-3 opacity-60 blur-[1px] transform rotate-1 scale-[0.95] origin-top-left">
         <div className="h-3 bg-slate-800 rounded w-3/4"></div>
         <div className="h-3 bg-slate-600 rounded w-full"></div>
         <div className="h-3 bg-slate-600 rounded w-5/6"></div>
         <div className="h-24 bg-slate-200 rounded w-full mt-4 border border-slate-300"></div>
         <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="h-8 bg-slate-200 rounded"></div>
            <div className="h-8 bg-slate-200 rounded"></div>
         </div>
      </div>
      {/* Scanning Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.8)] animate-[scan_2s_linear_infinite] z-20"></div>
    </div>
    {/* Right: Structured Data */}
    <div className="w-1/2 p-4 bg-slate-50 font-mono text-[10px] relative">
      <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[10px] px-2 py-0.5 rounded">Digital Twin</div>
      <div className="mt-6 text-emerald-700 space-y-1">
        <p>{"{"}</p>
        <p className="pl-2">"doc_type": "Invoice",</p>
        <p className="pl-4">"entities": [</p>
        <p className="pl-4">{"{ 'key': 'Vendor', 'val': 'AWS' },"}</p>
        <p className="pl-4">{"{ 'key': 'Total', 'val': 500.00 }"}</p>
        <p className="pl-2">],</p>
        <p className="pl-2">"table_data": {"{ ... }"}</p>
        <p className="pl-2">"confidence": 0.998</p>
        <p>{"}"}</p>
      </div>
    </div>

  </div>
);

const CrawlerVisualizer = () => (
  <div className="relative w-full h-full min-h-[240px] bg-[#1e1e1e] rounded-xl overflow-hidden border border-slate-700 font-mono text-xs p-5 flex flex-col shadow-2xl">
    <div className="flex items-center space-x-2 mb-4 border-b border-gray-700 pb-3">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
      <span className="text-slate-400 ml-2 text-[10px] uppercase tracking-wider">Spider_Agent_V2.py</span>
    </div>
    <div className="flex-grow space-y-2 text-green-400 overflow-hidden">
       <p><span className="text-blue-400">➜</span> <span className="text-yellow-300">Generating</span> crawler code for "SSE Announcements"...</p>
       <p><span className="text-blue-400">➜</span> <span className="text-purple-400">Bypassing</span> captcha (Success 0.4s)</p>
       <p><span className="text-blue-400">➜</span> <span className="text-slate-300">Fetching</span> https://sse.com.cn/disclosure...</p>
       <p><span className="text-blue-400">➜</span> <span className="text-white">Extracted 1,204 PDF links.</span></p>
       <p><span className="text-blue-400">➜</span> <span className="text-orange-400">Parsing</span> tables to CSV buffer...</p>
       <p className="animate-pulse">_</p>
    </div>
  </div>
);

const AIBaseVisualizer = () => (
  <div className="relative w-full h-full min-h-[240px] bg-slate-50 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center p-6 shadow-inner">
    <div className="flex items-center space-x-6">
       {/* Input */}
       <div className="flex flex-col items-center group">
          <div className="w-14 h-14 bg-white border border-slate-300 rounded-2xl flex items-center justify-center shadow-sm group-hover:border-violet-400 transition-colors">
             <FileText size={24} className="text-slate-400 group-hover:text-violet-500"/>
          </div>
          <span className="text-[10px] mt-2 text-slate-500 font-bold uppercase tracking-wider">Complex Task</span>
       </div>
       
       {/* Router */}
       <div className="relative">
          <div className="w-20 h-20 bg-violet-100 border-4 border-violet-500 rounded-full flex items-center justify-center z-10 relative animate-pulse shadow-lg shadow-violet-200">
             <Network size={32} className="text-violet-600"/>
          </div>
          <div className="absolute top-1/2 left-full w-10 h-0.5 bg-slate-300 -translate-y-1/2"></div>
          <div className="absolute top-1/2 right-full w-10 h-0.5 bg-slate-300 -translate-y-1/2"></div>
       </div>

       {/* Models */}
       <div className="flex flex-col space-y-3">
          <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg border border-slate-100 shadow-sm opacity-50 scale-95">
             <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
             <span className="text-xs font-bold text-slate-700">Xer-Flash</span>
          </div>
          <div className="flex items-center space-x-3 bg-violet-600 px-4 py-3 rounded-lg border border-violet-700 shadow-xl text-white scale-110 relative z-10">
             <div className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></div>
             <div>
                <span className="text-xs font-bold block">DeepSeek-R1</span>
                <span className="text-[9px] opacity-80 block">Reasoning...</span>
             </div>
          </div>
          <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-lg border border-slate-100 shadow-sm opacity-50 scale-95">
             <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
             <span className="text-xs font-bold text-slate-700">Qwen-Max</span>
          </div>
       </div>
    </div>
  </div>
);

const DataBaseVisualizer = () => (
  <div className="relative w-full h-full min-h-[240px] bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-6 shadow-2xl group">
    <div className="grid grid-cols-4 gap-4 h-full items-end relative z-0">
       {[
         {h: '40%', color: 'bg-blue-500', name: '年报'},
         {h: '70%', color: 'bg-violet-500', name: '研报'},
         {h: '50%', color: 'bg-emerald-500', name: 'ESG'},
         {h: '85%', color: 'bg-orange-500', name: '舆情'},
       ].map((bar, i) => (
         <div key={i} className="flex flex-col justify-end h-full w-full">
            <div className="text-[10px] text-slate-400 text-center mb-2 opacity-50 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">{bar.name}</div>
            <div className={`w-full rounded-t-lg ${bar.color} opacity-80 hover:opacity-100 transition-all duration-500 relative`} style={{height: bar.h}}>
               <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
            </div>
         </div>
       ))}
    </div>
    
    {/* Animated Badge */}
    <div className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-lg text-white text-xs font-bold flex items-center shadow-lg transition-all group-hover:border-violet-500/50 z-10">
       <div className="relative mr-2">
         <div className="w-2 h-2 bg-violet-500 rounded-full animate-ping absolute inset-0 opacity-75"></div>
         <div className="w-2 h-2 bg-violet-400 rounded-full relative"></div>
       </div>
       <div className="flex flex-col leading-none">
         <span className="text-[9px] text-slate-400 uppercase tracking-wider mb-0.5">Asset Library</span>
         <span>100B+ Tokens</span>
       </div>
    </div>
  </div>
);

// ... General Visualizers ...

const HighlightVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center font-serif relative overflow-hidden">
     <div className="absolute top-4 left-4 flex items-center space-x-2 bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-full border border-yellow-100 shadow-sm z-20">
        <Highlighter size={12}/>
        <span className="text-[10px] font-bold uppercase tracking-wider">Smart Highlight</span>
     </div>
     <div className="text-sm text-slate-400 leading-8 w-full max-w-sm relative z-10">
        <div className="w-full h-2 bg-slate-100 rounded mb-4"></div>
        <div className="w-3/4 h-2 bg-slate-100 rounded mb-4"></div>
        
        {/* Highlighted Line */}
        <div className="relative inline-block w-full h-auto mb-1 group">
           <span className="relative z-10 text-slate-800 font-bold transition-colors">
              本报告期内，公司实现营业收入 52.3 亿元
           </span>
           <div className="absolute inset-0 bg-yellow-300/50 rounded -skew-x-6 origin-left animate-[growWidth_2s_ease-out_infinite]"></div>
           
           {/* Tooltip Popup */}
           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[9px] px-2 py-1 rounded shadow-lg opacity-0 animate-[fadeInOut_2s_ease-out_infinite]">
              Source: P.42 Table 3-1
           </div>
        </div>
        
        <div className="w-5/6 h-2 bg-slate-100 rounded mt-4"></div>
        <div className="w-full h-2 bg-slate-100 rounded mt-4"></div>
     </div>

  </div>
);

const DedupVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="absolute top-4 left-4 flex items-center space-x-2 bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full border border-blue-100 shadow-sm z-20">
        <GitMerge size={12}/>
        <span className="text-[10px] font-bold uppercase tracking-wider">De-duplication</span>
     </div>
     {/* Stack of Documents */}
     <div className="relative w-32 h-40 flex items-center justify-center">
        {/* Doc 1 (Left) */}
        <div className="absolute w-24 h-32 bg-white border border-slate-300 rounded shadow-md animate-[mergeLeft_3s_infinite]">
           <div className="h-2 w-12 bg-slate-200 mt-3 ml-3 rounded"></div>
           <div className="h-16 w-full bg-slate-50 mt-2 border-t border-slate-100"></div>
        </div>
        {/* Doc 2 (Right) */}
        <div className="absolute w-24 h-32 bg-white border border-slate-300 rounded shadow-md animate-[mergeRight_3s_infinite]">
           <div className="h-2 w-12 bg-slate-200 mt-3 ml-3 rounded"></div>
           <div className="h-16 w-full bg-slate-50 mt-2 border-t border-slate-100"></div>
        </div>
        
        {/* Master Doc (Center) */}
        <div className="absolute w-28 h-36 bg-white border-2 border-blue-500 rounded-lg shadow-xl z-10 flex flex-col items-center justify-center">
           <Fingerprint size={32} className="text-blue-500 mb-2"/>
           <span className="text-[10px] font-bold text-slate-700 bg-blue-100 px-2 py-0.5 rounded">Unique</span>
        </div>
     </div>

  </div>
);

const RuleEngineVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-[#0f172a] rounded-xl border border-slate-800 p-6 flex items-center justify-center relative">
     {/* Logic Flow */}
     <div className="flex items-center gap-2">
        {/* Input */}
        <div className="w-16 h-12 bg-slate-800 border border-slate-700 rounded flex items-center justify-center text-xs text-slate-400">
           Data
        </div>
        
        {/* Arrow */}
        <div className="w-8 h-0.5 bg-slate-600 relative">
           <div className="absolute w-2 h-2 bg-blue-500 rounded-full top-1/2 -translate-y-1/2 animate-[travel_2s_linear_infinite]"></div>
        </div>

        {/* Diamond Decision */}
        <div className="w-16 h-16 bg-blue-900/30 border-2 border-blue-500 rotate-45 flex items-center justify-center z-10">
           <div className="-rotate-45 text-[10px] font-bold text-blue-400 text-center">
              IF<br/>{"> 90%"}
           </div>
        </div>

        {/* Output Paths */}
        <div className="flex flex-col gap-8 ml-2">
           <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-slate-600"></div>
              <div className="px-3 py-1 bg-emerald-900/30 border border-emerald-500/50 text-emerald-400 rounded text-[10px] flex items-center">
                 <Check size={10} className="mr-1"/> PASS
              </div>
           </div>
           <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-slate-600"></div>
              <div className="px-3 py-1 bg-red-900/30 border border-red-500/50 text-red-400 rounded text-[10px] flex items-center">
                 <X size={10} className="mr-1"/> REJECT
              </div>
           </div>
        </div>
     </div>

  </div>
);

const AnomalyVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden">
     <div className="w-full max-w-xs h-32 flex items-end justify-between gap-1 relative">
        {[20, 35, 25, 40, 30, 95, 35, 25, 40, 30].map((h, i) => (
           <div 
             key={i} 
             className={`w-full rounded-t transition-all duration-500 ${h > 80 ? 'bg-red-500 animate-pulse' : 'bg-blue-300'}`}
             style={{ height: `${h}%` }}
           >
              {h > 80 && (
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[9px] px-2 py-1 rounded shadow-lg whitespace-nowrap animate-bounce z-20">
                    <AlertTriangle size={10} className="inline mr-1"/> Anomaly
                 </div>
              )}
           </div>
        ))}
        {/* Grid Lines */}
        <div className="absolute inset-0 border-b border-l border-slate-200 pointer-events-none"></div>
        <div className="absolute top-1/2 w-full h-px bg-slate-200 border-t border-dashed border-slate-300"></div>
     </div>
     <div className="mt-4 flex gap-4 text-[10px] text-slate-500 uppercase tracking-widest">
        <span className="flex items-center"><div className="w-2 h-2 bg-blue-300 rounded-full mr-1"></div> Normal</span>
        <span className="flex items-center"><div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div> Spike</span>
     </div>
  </div>
);

const JudgeVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center relative">
     <div className="relative w-32 h-40 bg-slate-50 border border-slate-200 shadow-md rounded p-3 flex flex-col gap-2">
        <div className="w-full h-2 bg-slate-200 rounded"></div>
        <div className="w-3/4 h-2 bg-slate-200 rounded"></div>
        <div className="w-full h-2 bg-slate-200 rounded"></div>
        <div className="w-5/6 h-2 bg-slate-200 rounded"></div>
        
        {/* Scanner Bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.5)] animate-[scanDown_2s_linear_infinite]"></div>

        {/* Stamp */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
           <div className="w-24 h-24 border-4 border-emerald-500 rounded-full flex items-center justify-center opacity-0 animate-[stamp_2s_cubic-bezier(0.175,0.885,0.32,1.275)_infinite]">
              <div className="flex flex-col items-center text-emerald-600 -rotate-12">
                 <CheckCircle2 size={32} strokeWidth={3}/>
                 <span className="text-sm font-black uppercase tracking-widest border-t-2 border-emerald-500 mt-1 pt-1">Verified</span>
              </div>
           </div>
        </div>
     </div>

  </div>
);

const GraphBuilderVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-[#0f172a] rounded-xl border border-slate-800 p-6 flex items-center justify-center relative overflow-hidden">
     {/* Central Node */}
     <div className="relative z-10 w-14 h-14 bg-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-500/30">
        <Share2 size={24} className="text-white"/>
     </div>

     {/* Child Nodes & Lines */}
     {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
           {/* Line */}
           <div 
             className="absolute top-1/2 left-1/2 h-0.5 bg-slate-600 origin-left animate-[expandLine_1s_ease-out_forwards]"
             style={{ 
                width: '80px', 
                transform: `rotate(${i * 120 - 90}deg)`,
                animationDelay: `${i * 0.3}s`
             }}
           ></div>
           {/* Node */}
           <div 
             className="absolute top-1/2 left-1/2 w-8 h-8 bg-slate-800 border border-violet-400 rounded-full flex items-center justify-center shadow-sm opacity-0 animate-[popInGraph_0.5s_backwards]"
             style={{
                transform: `translate(-50%, -50%) rotate(${i * 120 - 90}deg) translateX(80px) rotate(-${i * 120 - 90}deg)`,
                animationDelay: `${i * 0.3 + 0.5}s`
             }}
           >
              <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
           </div>
        </React.Fragment>
     ))}

  </div>
);

const RerankVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden">
     {/* Top Left Badge */}
     <div className="absolute top-4 left-4 flex items-center space-x-2 bg-violet-50 text-violet-600 px-3 py-1.5 rounded-full border border-violet-100 shadow-sm z-20">
        <div className="w-2 h-2 bg-violet-500 rounded-full animate-pulse"></div>
        <span className="text-[10px] font-bold uppercase tracking-wider">Dynamic Ranking</span>
     </div>

     <div className="w-full max-w-xs space-y-3 relative z-10">
        <div className="flex items-center justify-between text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">
           <span>Search Results</span>
           <span>Relevance</span>
        </div>
        
        {/* Item 1: High Score */}
        <div className="relative h-10 bg-white border border-violet-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-center group animate-[slideIn_0.5s_ease-out_forwards]" style={{animationDelay: '0s'}}>
           <div className="absolute top-0 left-0 h-full bg-violet-100/50 w-full origin-left animate-[growBar1_1.5s_ease-out_forwards]"></div>
           <div className="relative px-3 flex items-center justify-between text-xs font-bold text-slate-700 z-10">
              <span className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-violet-500 mr-2"></div>Doc A (Exact)</span>
              <span className="font-mono text-violet-600">0.95</span>
           </div>
        </div>

        {/* Item 2: Mid Score */}
        <div className="relative h-10 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-center opacity-80 animate-[slideIn_0.5s_ease-out_forwards]" style={{animationDelay: '0.1s'}}>
           <div className="absolute top-0 left-0 h-full bg-slate-100 w-full origin-left animate-[growBar2_1.5s_ease-out_forwards]"></div>
           <div className="relative px-3 flex items-center justify-between text-xs font-medium text-slate-600 z-10">
              <span>Doc B (Related)</span>
              <span className="font-mono">0.60</span>
           </div>
        </div>

        {/* Item 3: Low Score */}
        <div className="relative h-10 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-center opacity-60 animate-[slideIn_0.5s_ease-out_forwards]" style={{animationDelay: '0.2s'}}>
           <div className="absolute top-0 left-0 h-full bg-slate-100 w-full origin-left animate-[growBar3_1.5s_ease-out_forwards]"></div>
           <div className="relative px-3 flex items-center justify-between text-xs text-slate-500 z-10">
              <span>Doc C (Noise)</span>
              <span className="font-mono">0.30</span>
           </div>
        </div>
     </div>

     {/* Processing Indicator */}
     <div className="mt-6 flex items-center text-[10px] text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 shadow-sm animate-pulse">
        <RefreshCw size={10} className="mr-2 animate-spin"/>
        Re-ranking in progress...
     </div>


  </div>
);

const MultilingualVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col items-center justify-center relative overflow-hidden">
     {/* Globe Background */}
     <div className="absolute inset-0 opacity-10 flex items-center justify-center">
        <Globe size={200} className="text-slate-500 animate-[spin_60s_linear_infinite]"/>
     </div>

     <div className="relative z-10 flex flex-col items-center gap-4">
        {/* Input Text */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 text-xs text-slate-300 shadow-lg max-w-[200px] text-center">
           "Financial Report 2024"
        </div>

        {/* Translation Arrows */}
        <div className="flex gap-2">
           <div className="w-0.5 h-8 bg-gradient-to-b from-slate-600 to-blue-500"></div>
           <div className="w-0.5 h-8 bg-gradient-to-b from-slate-600 to-violet-500"></div>
           <div className="w-0.5 h-8 bg-gradient-to-b from-slate-600 to-emerald-500"></div>
        </div>

        {/* Output Cards */}
        <div className="flex gap-3">
           <div className="bg-blue-900/30 border border-blue-500/30 rounded p-2 text-[10px] text-blue-300 w-16 text-center animate-[fadeInUp_0.5s_ease-out_forwards]" style={{animationDelay: '0.2s'}}>
              财务报告
           </div>
           <div className="bg-violet-900/30 border border-violet-500/30 rounded p-2 text-[10px] text-violet-300 w-16 text-center animate-[fadeInUp_0.5s_ease-out_forwards]" style={{animationDelay: '0.4s'}}>
              Informe
           </div>
           <div className="bg-emerald-900/30 border border-emerald-500/30 rounded p-2 text-[10px] text-emerald-300 w-16 text-center animate-[fadeInUp_0.5s_ease-out_forwards]" style={{animationDelay: '0.6s'}}>
              レポート
           </div>
        </div>
     </div>

  </div>
);

const VectorSearchVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-[#0f172a] rounded-xl border border-slate-800 p-6 flex items-center justify-center relative overflow-hidden">
     {/* Grid Background */}
     <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
     
     {/* Points */}
     {[...Array(15)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-1.5 h-1.5 bg-slate-600 rounded-full"
          style={{
             top: `${Math.random() * 80 + 10}%`,
             left: `${Math.random() * 80 + 10}%`,
             opacity: Math.random() * 0.5 + 0.2
          }}
        ></div>
     ))}

     {/* Query Point */}
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.8)] z-20 animate-pulse"></div>
     
     {/* Nearest Neighbors */}
     <div className="absolute top-[40%] left-[60%] w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)] z-10 animate-[ping_2s_infinite]"></div>
     <div className="absolute top-[55%] left-[45%] w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)] z-10 animate-[ping_2s_infinite]" style={{animationDelay: '0.5s'}}></div>
     
     {/* Connection Lines */}
     <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <line x1="50%" y1="50%" x2="60%" y2="40%" stroke="#34d399" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 2"/>
        <line x1="50%" y1="50%" x2="45%" y2="55%" stroke="#34d399" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4 2"/>
     </svg>
  </div>
);

const SmartParsingVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center relative">
     <div className="flex gap-4 items-center">
        {/* Unstructured */}
        <div className="w-24 h-32 bg-slate-100 border border-slate-200 rounded p-2 text-[6px] text-slate-400 overflow-hidden relative group">
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-100"></div>
           Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/50 backdrop-blur-sm">
              <FileText size={24} className="text-slate-400"/>
           </div>
        </div>

        {/* Arrow */}
        <div className="flex flex-col items-center gap-1">
           <div className="w-12 h-0.5 bg-slate-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-violet-500 -translate-x-full animate-[slideRight_1.5s_infinite]"></div>
           </div>
           <Wand2 size={12} className="text-violet-500 animate-pulse"/>
        </div>

        {/* Structured */}
        <div className="w-24 h-32 bg-violet-50 border border-violet-200 rounded p-2 flex flex-col gap-2 shadow-sm">
           <div className="w-full h-8 bg-white rounded border border-violet-100 flex items-center px-2 gap-2">
              <div className="w-4 h-4 bg-violet-100 rounded-full"></div>
              <div className="w-8 h-1 bg-slate-200 rounded"></div>
           </div>
           <div className="w-full h-8 bg-white rounded border border-violet-100 flex items-center px-2 gap-2">
              <div className="w-4 h-4 bg-violet-100 rounded-full"></div>
              <div className="w-8 h-1 bg-slate-200 rounded"></div>
           </div>
           <div className="w-full h-8 bg-white rounded border border-violet-100 flex items-center px-2 gap-2">
              <div className="w-4 h-4 bg-violet-100 rounded-full"></div>
              <div className="w-8 h-1 bg-slate-200 rounded"></div>
           </div>
        </div>
     </div>

  </div>
);

const NERVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center font-mono text-xs relative">
     <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 max-w-xs leading-6">
        <span className="text-slate-600">Apple Inc.</span>
        <span className="inline-flex items-center ml-1 px-1.5 py-0.5 rounded bg-blue-100 text-blue-600 text-[9px] font-bold border border-blue-200 align-middle transform hover:scale-110 transition-transform cursor-default">
           <Building size={8} className="mr-1"/> ORG
        </span>
        <span className="text-slate-600 mx-1">announced</span>
        <span className="text-slate-600">iPhone 15</span>
        <span className="inline-flex items-center ml-1 px-1.5 py-0.5 rounded bg-purple-100 text-purple-600 text-[9px] font-bold border border-purple-200 align-middle transform hover:scale-110 transition-transform cursor-default">
           <Box size={8} className="mr-1"/> PROD
        </span>
        <span className="text-slate-600 mx-1">on</span>
        <span className="text-slate-600">Sept 12</span>
        <span className="inline-flex items-center ml-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-600 text-[9px] font-bold border border-emerald-200 align-middle transform hover:scale-110 transition-transform cursor-default">
           <Calendar size={8} className="mr-1"/> DATE
        </span>
     </div>
  </div>
);

const LogicVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-[#1e293b] rounded-xl border border-slate-700 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="flex flex-col gap-4 w-full max-w-[200px]">
        {/* Step 1 */}
        <div className="flex items-center gap-3 opacity-0 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '0s'}}>
           <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] text-white font-bold">1</div>
           <div className="h-2 bg-slate-700 rounded w-full overflow-hidden">
              <div className="h-full bg-blue-500 w-full animate-[loadBar_1s_ease-out]"></div>
           </div>
        </div>
        {/* Step 2 */}
        <div className="flex items-center gap-3 opacity-0 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '0.8s'}}>
           <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-[10px] text-white font-bold">2</div>
           <div className="h-2 bg-slate-700 rounded w-full overflow-hidden">
              <div className="h-full bg-violet-500 w-full animate-[loadBar_1s_ease-out]"></div>
           </div>
        </div>
        {/* Step 3 */}
        <div className="flex items-center gap-3 opacity-0 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '1.6s'}}>
           <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] text-white font-bold">3</div>
           <div className="h-2 bg-slate-700 rounded w-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-full animate-[loadBar_1s_ease-out]"></div>
           </div>
        </div>
     </div>

  </div>
);

const LongTextVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="relative w-40 h-48 bg-slate-50 border border-slate-200 shadow-inner rounded overflow-hidden">
        {/* Infinite Scroll Content */}
        <div className="absolute top-0 left-0 w-full p-3 space-y-2 animate-[scrollUp_10s_linear_infinite]">
           {[...Array(10)].map((_, i) => (
              <div key={i} className="space-y-1">
                 <div className="w-full h-1.5 bg-slate-200 rounded"></div>
                 <div className="w-5/6 h-1.5 bg-slate-200 rounded"></div>
                 <div className="w-full h-1.5 bg-slate-200 rounded"></div>
              </div>
           ))}
        </div>
        
        {/* Reading Head */}
        <div className="absolute top-1/2 left-0 w-full h-8 bg-violet-500/10 border-y border-violet-500/30 backdrop-blur-[1px] z-10 flex items-center px-2">
           <div className="w-1.5 h-1.5 bg-violet-500 rounded-full animate-pulse"></div>
        </div>
     </div>
  </div>
);

const SentimentVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden">
     <div className="flex gap-6 items-end h-32">
        {/* Positive Bar */}
        <div className="w-12 bg-emerald-50 rounded-t-lg relative group overflow-hidden border border-emerald-100 h-full">
           <div className="absolute bottom-0 w-full bg-emerald-500 transition-all duration-1000 h-[75%] group-hover:h-[85%]"></div>
           <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-600 z-10">POS</div>
           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">75%</div>
        </div>
        {/* Neutral Bar */}
        <div className="w-12 bg-slate-50 rounded-t-lg relative group overflow-hidden border border-slate-200 h-full">
           <div className="absolute bottom-0 w-full bg-slate-400 transition-all duration-1000 h-[15%] group-hover:h-[20%]"></div>
           <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500 z-10">NEU</div>
        </div>
        {/* Negative Bar */}
        <div className="w-12 bg-red-50 rounded-t-lg relative group overflow-hidden border border-red-100 h-full">
           <div className="absolute bottom-0 w-full bg-red-500 transition-all duration-1000 h-[10%] group-hover:h-[15%]"></div>
           <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-red-600 z-10">NEG</div>
        </div>
     </div>
     <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Market Sentiment: <span className="font-bold text-emerald-600">Bullish</span></span>
     </div>
  </div>
);

const FinancialFootnoteVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center relative font-mono text-[10px]">
     <div className="bg-white p-4 rounded shadow-sm border border-slate-200 w-full max-w-xs relative">
        <div className="absolute -top-2 -right-2 bg-blue-600 text-white px-2 py-0.5 rounded text-[9px] shadow-sm">Footnote 7.b</div>
        <div className="space-y-2 text-slate-400">
           <div className="w-full h-1.5 bg-slate-100 rounded"></div>
           <div className="w-full h-1.5 bg-slate-100 rounded"></div>
           <div className="p-2 bg-blue-50 border border-blue-100 rounded text-slate-600 relative group cursor-help">
              <span className="text-blue-600 font-bold">* Adjusted EBITDA</span> excludes one-time restructuring costs of $12M.
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 bg-slate-800 text-white p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                 Standardized to GAAP: Net Income + Interest + Taxes + D&A + $12M
              </div>
           </div>
           <div className="w-3/4 h-1.5 bg-slate-100 rounded"></div>
        </div>
     </div>
  </div>
);

const AnnouncementVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="relative w-full max-w-xs">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200"></div>
        
        <div className="space-y-4 relative z-10">
           {/* Item 1 */}
           <div className="flex items-start gap-3 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '0s'}}>
              <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white shadow-sm flex items-center justify-center text-blue-600 shrink-0 z-10">
                 <Megaphone size={14}/>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100 text-[10px] text-slate-600 w-full shadow-sm">
                 <span className="font-bold text-slate-800 block mb-0.5">Dividend Declared</span>
                 $0.50 per share, payable Oct 15
              </div>
           </div>
           {/* Item 2 */}
           <div className="flex items-start gap-3 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '0.3s'}}>
              <div className="w-8 h-8 rounded-full bg-violet-100 border-2 border-white shadow-sm flex items-center justify-center text-violet-600 shrink-0 z-10">
                 <Factory size={14}/>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100 text-[10px] text-slate-600 w-full shadow-sm">
                 <span className="font-bold text-slate-800 block mb-0.5">New Plant Opening</span>
                 Capacity expansion in Vietnam
              </div>
           </div>
           {/* Item 3 */}
           <div className="flex items-start gap-3 animate-[fadeInRight_0.5s_forwards]" style={{animationDelay: '0.6s'}}>
              <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-white shadow-sm flex items-center justify-center text-orange-600 shrink-0 z-10">
                 <PenTool size={14}/>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100 text-[10px] text-slate-600 w-full shadow-sm">
                 <span className="font-bold text-slate-800 block mb-0.5">CEO Resignation</span>
                 Effective immediately
              </div>
           </div>
        </div>
     </div>

  </div>
);

const PolicyTaggingVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center relative">
     <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 w-full max-w-xs relative overflow-hidden">
        <div className="text-xs text-slate-800 font-serif leading-relaxed mb-3">
           "Enterprises in the <span className="bg-blue-100 text-blue-800 px-1 rounded">High-Tech Zone</span> are eligible for a <span className="bg-emerald-100 text-emerald-800 px-1 rounded">15% tax reduction</span> if R&D investment exceeds 5%."
        </div>
        <div className="flex flex-wrap gap-2">
           <div className="flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 text-[9px] font-bold uppercase rounded border border-blue-100 animate-[popIn_0.3s_backwards]" style={{animationDelay: '0.5s'}}>
              <LayoutTemplate size={10}/> Zone: High-Tech
           </div>
           <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-bold uppercase rounded border border-emerald-100 animate-[popIn_0.3s_backwards]" style={{animationDelay: '0.7s'}}>
              <Coins size={10}/> Benefit: Tax Cut
           </div>
           <div className="flex items-center gap-1 px-2 py-1 bg-violet-50 text-violet-600 text-[9px] font-bold uppercase rounded border border-violet-100 animate-[popIn_0.3s_backwards]" style={{animationDelay: '0.9s'}}>
              <Scale size={10}/> Cond: R&D {">"} 5%
           </div>
        </div>
     </div>

  </div>
);

const ESGVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-[#064e3b] rounded-xl border border-emerald-800 p-6 flex items-center justify-center relative overflow-hidden">
     {/* Background Leaves */}
     <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
     </div>

     <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-32 h-32">
           {/* Rings */}
           <svg className="w-full h-full -rotate-90">
              <circle cx="64" cy="64" r="56" fill="none" stroke="#065f46" strokeWidth="8"/>
              <circle cx="64" cy="64" r="56" fill="none" stroke="#34d399" strokeWidth="8" strokeDasharray="351" strokeDashoffset="35" className="animate-[dash_2s_ease-out_forwards]"/>
           </svg>
           {/* Score */}
           <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <span className="text-4xl font-bold">AA</span>
              <span className="text-[10px] opacity-80 tracking-widest">MSCI RATING</span>
           </div>
        </div>
        
        {/* Breakdown */}
        <div className="flex gap-4 mt-6 w-full max-w-xs justify-between text-white/80 text-[10px]">
           <div className="flex flex-col items-center gap-1">
              <div className="w-10 h-1 bg-emerald-800 rounded overflow-hidden"><div className="h-full bg-emerald-400 w-[80%]"></div></div>
              <span>Env</span>
           </div>
           <div className="flex flex-col items-center gap-1">
              <div className="w-10 h-1 bg-emerald-800 rounded overflow-hidden"><div className="h-full bg-emerald-400 w-[90%]"></div></div>
              <span>Soc</span>
           </div>
           <div className="flex flex-col items-center gap-1">
              <div className="w-10 h-1 bg-emerald-800 rounded overflow-hidden"><div className="h-full bg-emerald-400 w-[70%]"></div></div>
              <span>Gov</span>
           </div>
        </div>
     </div>

  </div>
);

const InternalRatingVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-900 rounded-xl border border-slate-800 p-6 flex items-center justify-center relative">
     <div className="relative w-64 h-40 flex items-end justify-center gap-1">
        {/* Radar Chart Background (Simplified) */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
           <Radar size={160} className="text-slate-500"/>
        </div>
        
        {/* Rating Card */}
        <div className="relative z-10 bg-slate-800 border border-slate-700 p-4 rounded-lg shadow-xl flex items-center gap-4 w-full max-w-[220px]">
           <div className="w-12 h-12 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-violet-900/50">
              B+
           </div>
           <div className="flex-1 space-y-2">
              <div className="flex justify-between text-[10px] text-slate-400">
                 <span>Credit Score</span>
                 <span className="text-white">720</span>
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-violet-600 to-blue-500 w-[75%] animate-[loadBar_1.5s_ease-out]"></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                 <span>Risk Level</span>
                 <span className="text-emerald-400">Low</span>
              </div>
           </div>
        </div>
     </div>
  </div>
);

const PenaltyVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-50 rounded-xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="text-center relative z-10">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-[pulse_2s_infinite]">
           <Gavel size={32}/>
        </div>
        <div className="bg-white border border-red-100 shadow-sm rounded-lg p-3 max-w-[200px]">
           <div className="text-xs font-bold text-slate-800 mb-1">Regulatory Warning</div>
           <div className="text-[10px] text-slate-500 leading-tight">
              "Violation of Article 23: Late Disclosure of Annual Report"
           </div>
           <div className="mt-2 flex justify-center">
              <span className="bg-red-50 text-red-600 text-[9px] px-2 py-0.5 rounded border border-red-100 font-bold uppercase">High Severity</span>
           </div>
        </div>
     </div>
     {/* Background Stripes */}
     <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'repeating-linear-gradient(45deg, #ef4444 0, #ef4444 10px, transparent 10px, transparent 20px)'}}></div>
  </div>
);

const CityInvestVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-white rounded-xl border border-slate-200 p-6 flex items-center justify-center relative overflow-hidden">
     {/* Map Background */}
     <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center grayscale"></div>
     
     <div className="relative z-10 grid grid-cols-2 gap-4 w-full max-w-xs">
        {/* City Card 1 */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow hover:border-blue-300 group cursor-pointer">
           <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                 <Building size={14} className="text-slate-400 group-hover:text-blue-500"/>
                 <span className="text-xs font-bold text-slate-700">Suzhou</span>
              </div>
              <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Top 5</span>
           </div>
           <div className="space-y-1">
              <div className="flex justify-between text-[9px] text-slate-500">
                 <span>GDP Growth</span>
                 <span className="font-mono text-slate-700">6.2%</span>
              </div>
              <div className="w-full h-1 bg-slate-100 rounded overflow-hidden">
                 <div className="h-full bg-blue-500 w-[85%]"></div>
              </div>
           </div>
        </div>

        {/* City Card 2 */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow hover:border-blue-300 group cursor-pointer opacity-80">
           <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                 <Building size={14} className="text-slate-400 group-hover:text-blue-500"/>
                 <span className="text-xs font-bold text-slate-700">Chengdu</span>
              </div>
           </div>
           <div className="space-y-1">
              <div className="flex justify-between text-[9px] text-slate-500">
                 <span>GDP Growth</span>
                 <span className="font-mono text-slate-700">5.8%</span>
              </div>
              <div className="w-full h-1 bg-slate-100 rounded overflow-hidden">
                 <div className="h-full bg-blue-500 w-[75%]"></div>
              </div>
           </div>
        </div>
     </div>
  </div>
);

const BusinessMatchVisualizer = () => (
  <div className="w-full h-full min-h-[240px] bg-slate-900 rounded-xl border border-slate-800 p-6 flex items-center justify-center relative overflow-hidden">
     <div className="flex items-center gap-8 relative z-10">
        {/* Left Entity */}
        <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-900/50">
              <Briefcase size={20} className="text-white"/>
           </div>
           <span className="text-[10px] text-slate-400">Investor A</span>
        </div>

        {/* Connection */}
        <div className="flex flex-col items-center gap-1">
           <div className="w-24 h-0.5 bg-slate-700 relative">
              <div className="absolute inset-0 bg-emerald-500 animate-[expandWidth_2s_ease-in-out_infinite]"></div>
           </div>
           <div className="bg-emerald-900/50 border border-emerald-500/50 px-2 py-0.5 rounded text-[9px] text-emerald-400 font-bold animate-pulse">
              98% Match
           </div>
        </div>

        {/* Right Entity */}
        <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 bg-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-violet-900/50">
              <Factory size={20} className="text-white"/>
           </div>
           <span className="text-[10px] text-slate-400">Project B</span>
        </div>
     </div>

  </div>
);


// --- Data ---

const foundationModules: ModuleContent[] = [
  {
    id: 'ocr',
    title: '通用 OCR',
    subtitle: 'Universal OCR',
    description: '支持多语言、多格式文档的高精度文字识别，能够处理复杂版面、手写体及模糊图像。',
    features: ['99.8% 识别准确率', '支持 50+ 种语言', '复杂表格还原'],
    specs: [
      { label: 'Latency', value: '< 100ms' },
      { label: 'Accuracy', value: '99.8%', highlight: true },
    ],
    visual: <OCRVisualizer />
  },
  {
    id: 'crawler',
    title: '智能爬虫',
    subtitle: 'Intelligent Crawler',
    description: '基于 AI 的自适应爬虫系统，能够自动应对反爬策略，高效采集全网公开数据。',
    features: ['自动验证码识别', '动态渲染页面抓取', '分布式高并发'],
    specs: [
      { label: 'Throughput', value: '10k/s' },
      { label: 'Success Rate', value: '99.5%' },
    ],
    visual: <CrawlerVisualizer />
  },
  {
    id: 'llm',
    title: '大模型基座',
    subtitle: 'LLM Foundation',
    description: '集成了 DeepSeek, Qwen, Llama 等前沿开源模型，并通过 MoE 架构进行调度，实现最优的成本与性能平衡。',
    features: ['MoE 混合专家架构', '私有化部署支持', '微调适配', '超长上下文'],
    specs: [
      { label: 'Context', value: '128k - 1M', highlight: true },
      { label: 'Models', value: 'DeepSeek/Qwen' },
    ],
    visual: <AIBaseVisualizer />
  },
  {
    id: 'db',
    title: '数据基座',
    subtitle: 'Data Infrastructure',
    description: '高性能向量数据库与图数据库的融合架构，为上层应用提供毫秒级的数据检索与关联查询能力。',
    features: ['向量/全文混合检索', '实时数据同步', 'PB 级数据存储'],
    specs: [
      { label: 'QPS', value: '50,000+' },
      { label: 'Latency', value: '< 10ms' },
    ],
    visual: <DataBaseVisualizer />
  }
];

const generalModules: ModuleContent[] = [
  {
    id: 'highlight',
    title: '高亮溯源',
    subtitle: 'Highlight Source',
    description: '在原始文档中精确定位答案出处，提供“所见即所得”的可信溯源体验，彻底消除 AI 幻觉风险。',
    features: ['坐标级定位', '原文高亮跳转', '表格/图片溯源', '置信度展示'],
    specs: [
      { label: 'Precision', value: 'Sentence-level', highlight: true },
      { label: 'Format', value: 'PDF/HTML' },
    ],
    visual: <HighlightVisualizer />
  },
  {
    id: 'parsing',
    title: '智能解析',
    subtitle: 'Smart Parsing',
    description: '将非结构化文档（PDF, Word, HTML）解析为结构化数据，保留文档的层级结构与语义信息。',
    features: ['段落/表格/图片分离', '阅读顺序重构', '目录树生成'],
    specs: [
      { label: 'Speed', value: '200 pages/s' },
      { label: 'Structure', value: 'JSON/Markdown' },
    ],
    visual: <SmartParsingVisualizer />
  },
  {
    id: 'dedup',
    title: '文档去重',
    subtitle: 'Document Deduplication',
    description: '基于语义指纹的文档去重技术，有效识别内容重复或高度相似的文档，减少数据冗余。',
    features: ['语义级去重', '跨语言去重', '增量去重'],
    specs: [
      { label: 'Accuracy', value: '99.9%' },
      { label: 'Speed', value: '1GB/s' },
    ],
    visual: <DedupVisualizer />
  },
  {
    id: 'rule',
    title: '规则引擎',
    subtitle: 'Rule Engine',
    description: '可视化的规则编排引擎，支持将业务逻辑转化为可执行的规则链，实现复杂的业务决策自动化。',
    features: ['拖拽式编排', '实时规则热更', '复杂逻辑嵌套'],
    specs: [
      { label: 'Rules', value: 'Unlimited' },
      { label: 'Execution', value: 'Real-time' },
    ],
    visual: <RuleEngineVisualizer />
  },
  {
    id: 'anomaly',
    title: '异常检测',
    subtitle: 'Anomaly Detection',
    description: '基于统计学与深度学习的异常检测算法，自动发现数据中的离群点与异常模式。',
    features: ['无监督学习', '多维指标关联', '实时告警'],
    specs: [
      { label: 'Recall', value: '> 95%' },
      { label: 'False Positive', value: '< 1%' },
    ],
    visual: <AnomalyVisualizer />
  },
  {
    id: 'judge',
    title: '智能评价',
    subtitle: 'AI Evaluation',
    description: '利用大模型对文本质量、相关性、安全性等多维度指标进行自动评分与反馈。',
    features: ['多维度打分', '自定义评价标准', '人类反馈对齐'],
    specs: [
      { label: 'Consistency', value: 'High' },
      { label: 'Cost', value: 'Low' },
    ],
    visual: <JudgeVisualizer />
  },
  {
    id: 'multilingual',
    title: '多语言支持',
    subtitle: 'Multilingual Support',
    description: '支持 100+ 种语言的自动识别与互译，打破语言障碍，实现全球化业务覆盖。',
    features: ['语种自动检测', '高保真翻译', '跨语言检索'],
    specs: [
      { label: 'Languages', value: '100+' },
      { label: 'BLEU', value: '> 40' },
    ],
    visual: <MultilingualVisualizer />
  },
  {
    id: 'graph',
    title: '图谱构建',
    subtitle: 'Graph Builder',
    description: '从非结构化文本中自动抽取实体与关系，构建企业级知识图谱，发现数据间的隐性关联。',
    features: ['实体关系抽取', '图谱融合', '知识推理'],
    specs: [
      { label: 'Nodes', value: 'Billions' },
      { label: 'Edges', value: 'Trillions' },
    ],
    visual: <GraphBuilderVisualizer />
  },
  {
    id: 'rerank',
    title: '召回重排',
    subtitle: 'Rerank',
    description: '基于 Cross-Encoder 的精细化重排模型，大幅提升检索结果的相关性与准确率。',
    features: ['语义相关性打分', '个性化重排', '多路召回融合'],
    specs: [
      { label: 'MRR@10', value: '0.85' },
      { label: 'Latency', value: '20ms' },
    ],
    visual: <RerankVisualizer />
  },
  {
    id: 'vector',
    title: '向量检索',
    subtitle: 'Vector Search',
    description: '高性能向量检索引擎，支持亿级向量的毫秒级相似度搜索，赋能语义检索与推荐系统。',
    features: ['HNSW 索引', '标量混合过滤', '分布式部署'],
    specs: [
      { label: 'Dimension', value: '768/1536' },
      { label: 'Recall', value: '99%' },
    ],
    visual: <VectorSearchVisualizer />
  },
  {
    id: 'ner',
    title: '实体识别',
    subtitle: 'NER',
    description: '精准识别文本中的人名、地名、机构名、时间、金额等关键实体信息。',
    features: ['预定义实体库', '少样本学习', '嵌套实体识别'],
    specs: [
      { label: 'F1 Score', value: '0.92' },
      { label: 'Types', value: 'Customizable' },
    ],
    visual: <NERVisualizer />
  },
  {
    id: 'logic',
    title: '逻辑推演',
    subtitle: 'Logical Reasoning',
    description: '基于大模型的逻辑推理能力，处理复杂的因果分析、数值计算与逻辑判断任务。',
    features: ['链式思维 (CoT)', '多步推理', '矛盾检测'],
    specs: [
      { label: 'Reasoning', value: 'Complex' },
      { label: 'Accuracy', value: 'High' },
    ],
    visual: <LogicVisualizer />
  }
];

const scenarioModules: ModuleContent[] = [
  {
    id: 'sentiment',
    title: '舆情标签标注',
    subtitle: 'Sentiment Tagging',
    description: '自动对海量新闻、社交媒体内容进行情感倾向分析与风险事件打标，快速识别负面舆情。',
    features: ['正负面情感判断', '风险事件分类', '主体关联分析', '实时流处理'],
    specs: [
      { label: 'Throughput', value: 'High', highlight: true },
      { label: 'Latency', value: 'Real-time', highlight: true },
    ],
    visual: <SentimentVisualizer />
  },
  {
    id: 'footnote',
    title: '财务附注处理',
    subtitle: 'Financial Footnote',
    description: '针对财报附注中的复杂表格与长文本进行结构化提取，辅助财务分析与审计。',
    features: ['跨页表格合并', '会计科目对齐', '勾稽关系校验'],
    specs: [
      { label: 'Accuracy', value: '98%' },
      { label: 'Domain', value: 'Finance' },
    ],
    visual: <FinancialFootnoteVisualizer />
  },
  {
    id: 'announcement',
    title: '公告数据处理',
    subtitle: 'Announcement Data',
    description: '实时采集并解析上市公司公告，提取关键事件（如并购、增发、高管变动）信息。',
    features: ['事件抽取', '影响评估', '历史回溯'],
    specs: [
      { label: 'Coverage', value: 'A/H/US' },
      { label: 'Speed', value: 'T+0' },
    ],
    visual: <AnnouncementVisualizer />
  },
  {
    id: 'policy',
    title: '政策标签标注',
    subtitle: 'Policy Tagging',
    description: '对政府发布的政策文件进行自动分类与标签化，构建政策知识库，辅助合规与决策。',
    features: ['政策分类', '适用行业匹配', '时效性管理'],
    specs: [
      { label: 'Tags', value: 'Hierarchical' },
      { label: 'Update', value: 'Daily' },
    ],
    visual: <PolicyTaggingVisualizer />
  },
  {
    id: 'esg',
    title: 'ESG数据处理',
    subtitle: 'ESG Data Processing',
    description: '从企业社会责任报告中提取 ESG 关键指标，生成 ESG 评级与分析报告。',
    features: ['指标自动提取', '碳排放计算', '行业对标分析'],
    specs: [
      { label: 'Standards', value: 'GRI/SASB' },
      { label: 'Coverage', value: 'Global' },
    ],
    visual: <ESGVisualizer />
  },
  {
    id: 'rating',
    title: '内评数据处理',
    subtitle: 'Internal Rating',
    description: '整合企业内外部数据，构建信用评分模型，辅助银行与金融机构进行信贷审批。',
    features: ['多源数据融合', '评分卡模型', '风险预警'],
    specs: [
      { label: 'Model', value: 'Customizable' },
      { label: 'Security', value: 'High' },
    ],
    visual: <InternalRatingVisualizer />
  },
  {
    id: 'penalty',
    title: '处罚报告处理',
    subtitle: 'Penalty Report',
    description: '自动采集并解析监管机构的行政处罚文书，建立企业黑名单与风险数据库。',
    features: ['处罚主体识别', '违规类型分类', '处罚金额提取'],
    specs: [
      { label: 'Source', value: 'Official' },
      { label: 'Accuracy', value: '99%' },
    ],
    visual: <PenaltyVisualizer />
  },
  {
    id: 'city',
    title: '城投数据处理',
    subtitle: 'City Invest Data',
    description: '针对城投平台的融资、债务、项目等数据进行深度挖掘与分析，评估区域债务风险。',
    features: ['隐性债务识别', '区域经济分析', '关联方穿透'],
    specs: [
      { label: 'Depth', value: 'Deep' },
      { label: 'Region', value: 'All CN' },
    ],
    visual: <CityInvestVisualizer />
  },
  {
    id: 'match',
    title: '主营业务匹配',
    subtitle: 'Business Match',
    description: '基于语义理解技术，将企业主营业务描述映射到标准行业分类（如申万、国标）。',
    features: ['语义匹配', '多级分类', '模糊检索'],
    specs: [
      { label: 'Standard', value: 'GICS/SW' },
      { label: 'Top-1', value: '> 90%' },
    ],
    visual: <BusinessMatchVisualizer />
  }
];

// --- Main Component ---

export default function Architecture() {
  const [activeLayer, setActiveLayer] = useState<'foundation' | 'general' | 'scenario'>('foundation');
  const [selectedModule, setSelectedModule] = useState<ModuleContent>(foundationModules[0]);

  const getActiveModules = (): ModuleContent[] => {
    switch (activeLayer) {
      case 'foundation': return foundationModules;
      case 'general': return generalModules;
      case 'scenario': return scenarioModules;
      default: return foundationModules;
    }
  };

  useEffect(() => {
    const modules = getActiveModules();
    setSelectedModule(modules[0]);
  }, [activeLayer]);

  return (
    <section id="architecture" className="relative py-32 bg-slate-50 dark:bg-[#0B0F19] overflow-hidden transition-colors duration-500">
      {/* Background Grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 mb-6 border border-blue-200 dark:border-blue-700/50">
            <Layers size={14} className="mr-2" /> 模组化架构
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-6">
            Flexible Modular Architecture
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Xer 采用高度解耦的模组化设计。企业可根据业务需求，像搭积木一样自由组合原子能力，构建专属的 AI 生产线。
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Layer Switcher & Module List */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Layer Switcher */}
            <ScrollReveal direction="left" className="bg-slate-100 dark:bg-slate-800/50 rounded-lg p-1 flex mb-6">
              {(['foundation', 'general', 'scenario'] as const).map((layer) => (
                <button
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all capitalize ${
                    activeLayer === layer
                      ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {layer}
                </button>
              ))}
            </ScrollReveal>

            {/* Module List */}
            <ScrollReveal direction="left" delay={100} className="grid grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {getActiveModules().map((module) => (
                <button
                  key={module.id}
                  onClick={() => setSelectedModule(module)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 group h-full flex flex-col justify-between ${
                    selectedModule.id === module.id
                      ? 'bg-white dark:bg-slate-900 border-blue-500 shadow-md ring-1 ring-blue-500/20'
                      : 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MODULE</span>
                    {selectedModule.id === module.id && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    )}
                  </div>
                  <h3 className={`font-bold text-base transition-colors ${
                    selectedModule.id === module.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white'
                  }`}>
                    {module.title}
                  </h3>
                </button>
              ))}
            </ScrollReveal>

          </div>

          {/* Right Column: Detail View */}
          <div className="lg:col-span-8">
            <ScrollReveal direction="right" className="h-full">
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden h-full flex flex-col">
                
                {/* Visualizer Area */}
                <div className="relative h-[300px] md:h-[400px] bg-slate-50 dark:bg-slate-950 p-8 flex items-center justify-center border-b border-slate-200 dark:border-slate-800">
                  <div className="w-full h-full max-w-2xl mx-auto">
                     {selectedModule.visual}
                  </div>

                  {/* Floating Specs */}
                  <div className="absolute top-6 right-6 flex flex-col gap-2">
                    {selectedModule.specs.map((spec, i) => (
                      <div key={i} className={`px-3 py-1.5 rounded-lg text-xs font-mono backdrop-blur-md border shadow-sm ${
                        spec.highlight 
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400' 
                          : 'bg-slate-900/80 border-slate-700 text-slate-300'
                      }`}>
                        <span className="opacity-70 mr-2">{spec.label}:</span>
                        <span className="font-bold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {selectedModule.title}
                    </h3>
                    <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-mono">
                      {selectedModule.subtitle}
                    </span>
                  </div>
                  
                  <div className="flex items-start gap-4 mb-8">
                    <div className="w-1 h-12 bg-blue-500 rounded-full flex-shrink-0" />
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedModule.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedModule.features.map((feature, i) => (
                      <div key={i} className="flex items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                        <CheckCircle2 size={16} className="text-blue-500 mr-3 flex-shrink-0" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>


    </section>
  );
}
