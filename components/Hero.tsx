
import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowRight, PlayCircle, Binary, BoxSelect, Trophy } from 'lucide-react';
import { authService } from '../services/authService';

interface HeroProps {
  darkMode: boolean;
}

// --- Premium 3D Magnetic Button Component (Optimized) ---
interface PremiumButtonProps {
  text: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  primary?: boolean;
}

const PremiumButton: React.FC<PremiumButtonProps> = ({ text, icon, onClick, primary = true }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    
    // Calculate relative position (-1 to 1)
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = (x / rect.width - 0.5);
    const yPct = (y / rect.height - 0.5);

    // Calculate rotation (Sensitivity tuned for elegance)
    const rotateX = yPct * -25; 
    const rotateY = xPct * 25;

    // Direct DOM manipulation for high performance (Bypasses React Render Cycle)
    btnRef.current.style.transition = 'transform 0.1s ease-out';
    btnRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.1, 1.1, 1.1)`;
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    btnRef.current.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    btnRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // Initial style to ensure consistency
      style={{ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)" }}
      className={`
        relative group flex items-center justify-center 
        px-10 py-5 rounded-xl preserve-3d will-change-transform
        ${primary ? 'text-white' : 'text-slate-700 dark:text-white'}
      `}
    >
      {/* 1. Button Surface Background with Strong Shadow */}
      <div 
        className={`
          absolute inset-0 rounded-xl pointer-events-none transition-all duration-300
          ${primary 
             ? 'bg-slate-900 dark:bg-[#2e1065] border border-violet-500/50 shadow-[0_10px_30px_-5px_rgba(124,58,237,0.5)]' 
             : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.1)]'}
           group-hover:shadow-[0_25px_60px_-10px_rgba(124,58,237,0.6)]
        `}
        style={{ transform: "translateZ(0px)" }}
      />
      
      {/* 2. Shine/Gradient Overlay */}
      {primary && (
        <div 
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
          style={{ transform: "translateZ(1px)" }} 
        />
      )}

      {/* 3. Content (Floating high in 3D space) */}
      <div 
        className="relative flex items-center gap-3 pointer-events-none"
        style={{ transform: "translateZ(40px)" }} // Increased Z for text separation
      >
        <span className="font-display font-bold text-lg tracking-wide">{text}</span>
        {icon && (
          <div className={`transition-transform duration-300 group-hover:translate-x-1 ${primary ? 'text-violet-300' : 'text-slate-400 group-hover:text-violet-600'}`}>
            {icon}
          </div>
        )}
      </div>
    </button>
  );
};

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const liveScoreRef = useRef<HTMLSpanElement>(null);
  
  // Game State
  const [maxScore, setMaxScore] = useState(0);
  
  // Refs for tracking score in animation loop without closure staleness
  const scoreUpdateRef = useRef(0); // Timestamp of last save
  const sessionMaxRef = useRef(0); // Highest score seen in this session (real-time)
  const lastSavedMaxRef = useRef(0); // Highest score successfully saved to DB

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    
    // Adaptive Colors based on theme
    const getColors = () => darkMode 
      ? ['#A78BFA', '#818CF8', '#22D3EE', '#E879F9'] 
      : ['#7C3AED', '#3B82F6', '#8B5CF6', '#06B6D4'];

    let currentColors = getColors();
    
    const mouse = { x: -1000, y: -1000 };

    // --- Cluster Tracking State ---
    interface TrackedCluster {
      x: number;
      y: number;
      count: number;
      opacity: number;
    }
    let persistentClusters: TrackedCluster[] = [];

    const handleResize = () => {
      if (containerRef.current) {
        width = canvas.width = containerRef.current.clientWidth;
        height = canvas.height = containerRef.current.clientHeight;
      }
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      shape: 'circle' | 'cross' | 'square';
      alpha: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.color = currentColors[Math.floor(Math.random() * currentColors.length)];
        this.alpha = Math.random() * 0.5 + 0.2;
        
        const rand = Math.random();
        if (rand > 0.8) this.shape = 'cross';
        else if (rand > 0.6) this.shape = 'square';
        else this.shape = 'circle';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;

        if (distance < maxDist) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (maxDist - distance) / maxDist;
          this.x -= forceDirectionX * force * 2;
          this.y -= forceDirectionY * force * 2;
        }

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        if (!ctx) return;
        ctx.globalAlpha = this.alpha * (darkMode ? 0.8 : 1);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;

        if (this.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (this.shape === 'square') {
          ctx.strokeRect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
        } else if (this.shape === 'cross') {
          ctx.beginPath();
          const s = this.size + 1;
          ctx.moveTo(this.x - s, this.y);
          ctx.lineTo(this.x + s, this.y);
          ctx.moveTo(this.x, this.y - s);
          ctx.lineTo(this.x, this.y + s);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.floor((width * height) / 12000);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const drawGrid = (time: number) => {
       if (!ctx) return;
       ctx.strokeStyle = darkMode ? 'rgba(34, 211, 238, 0.05)' : 'rgba(124, 58, 237, 0.08)';
       ctx.lineWidth = 1;
       
       const horizon = height * 0.8;
       const gridSpacing = 40;
       const offset = (time * 20) % gridSpacing;

       ctx.beginPath();
       for (let i = -width; i < width * 2; i += 100) {
         ctx.moveTo(i, height);
         ctx.lineTo(width / 2 + (i - width / 2) * 0.2, horizon - 100); 
       }
       for (let i = height; i > horizon - 100; i -= gridSpacing) {
          const y = i + offset;
          if (y > height) continue;
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
       }
       ctx.stroke();
    };

    let animationFrameId: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      drawGrid(time);

      // 1. Update Particles
      particles.forEach(p => p.update());

      // 2. Build Adjacency & Draw Lines
      const neighbors: number[][] = Array.from({ length: particles.length }, () => []);
      const LINE_THRESHOLD = 120; // Visual connection distance
      // OPTIMIZATION: Increased threshold to match visual lines better, reducing confusion
      const CLUSTER_THRESHOLD = 65; // 计算计数的距离

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.draw(); // Draw particle

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < LINE_THRESHOLD * LINE_THRESHOLD) {
            // Draw Line
            const dist = Math.sqrt(distSq);
            ctx.beginPath();
            ctx.strokeStyle = darkMode 
              ? `rgba(167, 139, 250, ${0.1 * (1 - dist / LINE_THRESHOLD)})` 
              : `rgba(139, 92, 246, ${0.15 * (1 - dist / LINE_THRESHOLD)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            // Build Neighbor Graph for Clusters
            if (distSq < CLUSTER_THRESHOLD * CLUSTER_THRESHOLD) {
                neighbors[i].push(j);
                neighbors[j].push(i);
            }
          }
        }
      }

      // 3. Find Connected Components (Clusters)
      const visited = new Uint8Array(particles.length);
      const currentClusters: {x: number, y: number, count: number}[] = [];

      for (let i = 0; i < particles.length; i++) {
          if (visited[i]) continue;
          
          const component: number[] = [i];
          visited[i] = 1;
          let head = 0;
          
          // BFS
          while(head < component.length) {
              const curr = component[head++];
              const currNeighbors = neighbors[curr];
              for(const n of currNeighbors) {
                  if(!visited[n]) {
                      visited[n] = 1;
                      component.push(n);
                  }
              }
          }

          // Filter significant clusters - Only show if count >= 15 as requested
          if (component.length >= 15) { 
              let sumX = 0, sumY = 0;
              for(const idx of component) {
                  sumX += particles[idx].x;
                  sumY += particles[idx].y;
              }
              currentClusters.push({
                  x: sumX / component.length,
                  y: sumY / component.length,
                  count: component.length
              });
          }
      }

      // 4. Update Persistent Clusters (Smoothing)
      const newTracked: TrackedCluster[] = [];
      const MATCH_RADIUS = 120; // Increased match radius for better stability
      const matchedIndices = new Set<number>();

      for (const raw of currentClusters) {
          let bestIdx = -1;
          let minDist = MATCH_RADIUS;

          for (let k = 0; k < persistentClusters.length; k++) {
              if (matchedIndices.has(k)) continue;
              const dx = persistentClusters[k].x - raw.x;
              const dy = persistentClusters[k].y - raw.y;
              const d = Math.sqrt(dx*dx + dy*dy);
              if (d < minDist) {
                  minDist = d;
                  bestIdx = k;
              }
          }

          if (bestIdx !== -1) {
              // Match found: Lerp position and update count
              const t = persistentClusters[bestIdx];
              t.x += (raw.x - t.x) * 0.15;
              t.y += (raw.y - t.y) * 0.15;
              t.count = raw.count;
              t.opacity = Math.min(t.opacity + 0.05, 1);
              matchedIndices.add(bestIdx);
              newTracked.push(t);
          } else {
              // New cluster
              newTracked.push({
                  x: raw.x,
                  y: raw.y,
                  count: raw.count,
                  opacity: 0
              });
          }
      }

      // Fade out unmatched clusters
      for (let k = 0; k < persistentClusters.length; k++) {
          if (!matchedIndices.has(k)) {
              const t = persistentClusters[k];
              t.opacity -= 0.05;
              if (t.opacity > 0) {
                  newTracked.push(t);
              }
          }
      }
      persistentClusters = newTracked;

      // --- LEADERBOARD LOGIC UPDATE ---
      let currentMaxParticles = 0;
      
      // Check all active clusters to find the biggest SINGLE cluster
      persistentClusters.forEach(c => {
          // Only count clusters that are visible enough and meet the new threshold logic indirectly via persistent array
          if (c.opacity > 0.1 && c.count > currentMaxParticles) {
              currentMaxParticles = c.count;
          }
      });

      // Update Live Score Display (Direct DOM)
      if (liveScoreRef.current) {
          liveScoreRef.current.innerText = currentMaxParticles.toString();
          if (currentMaxParticles > sessionMaxRef.current) {
             liveScoreRef.current.style.color = '#4ADE80'; // Green on record
             liveScoreRef.current.style.textShadow = '0 0 10px rgba(74, 222, 128, 0.5)';
          } else {
             liveScoreRef.current.style.color = '';
             liveScoreRef.current.style.textShadow = '';
          }
      }

      // 1. Update Session Max (Capture peaks even during throttle)
      if (currentMaxParticles > sessionMaxRef.current) {
          sessionMaxRef.current = currentMaxParticles;
          setMaxScore(currentMaxParticles); // Update UI immediately
      }

      // 2. Persist to DB (Throttled, saves the INCREMENT observed)
      const now = Date.now();
      if (now - scoreUpdateRef.current > 1000) { // Throttle 1s
          if (sessionMaxRef.current > lastSavedMaxRef.current) {
              const delta = sessionMaxRef.current - lastSavedMaxRef.current;
              // Pass the increment (delta) to be added to the database score
              // Game Type ID 1 = Particle Storm
              authService.saveScore(delta, 1);
              lastSavedMaxRef.current = sessionMaxRef.current;
              scoreUpdateRef.current = now;
          }
      }

      // 3. Reset Session Logic (Fix for subsequent scores not saving)
      // If the cluster disappears (count drops to 0 or very low), we reset the session tracker
      // This allows the user to start a "new game" and accumulate more points.
      if (currentMaxParticles === 0 && sessionMaxRef.current > 0) {
          sessionMaxRef.current = 0;
          lastSavedMaxRef.current = 0;
          // Note: We do NOT reset maxScore (UI state) so the user still sees their best run on screen
      }

      // 5. Draw Clusters UI
      persistentClusters.forEach(c => {
          if (c.opacity <= 0.01) return;
          ctx.globalAlpha = c.opacity;
          
          // Badge Background
          ctx.beginPath();
          ctx.arc(c.x, c.y, 16, 0, Math.PI * 2); // Increased size slightly
          ctx.fillStyle = darkMode ? 'rgba(124, 58, 237, 0.9)' : 'rgba(255, 255, 255, 0.95)';
          ctx.fill();
          
          // Border
          ctx.lineWidth = 2;
          ctx.strokeStyle = darkMode ? '#8B5CF6' : '#7C3AED';
          ctx.stroke();

          // Count Text
          ctx.fillStyle = darkMode ? '#FFFFFF' : '#6D28D9';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(c.count.toString(), c.x, c.y + 1);

          // Optional Label "Cluster"
          if (c.opacity > 0.8) {
              ctx.font = '10px sans-serif';
              ctx.fillStyle = darkMode ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.5)';
              ctx.fillText("Cluster", c.x, c.y - 24);
          }

          ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', handleResize);
    const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    currentColors = getColors(); // Reset colors on theme change
    handleResize();
    initParticles(); // Re-init particles to apply new colors
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [darkMode]);

  const scrollToDemo = () => {
    const element = document.getElementById('demo');
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden transition-colors duration-500 bg-[#F9FAFF] dark:bg-[#0B0F19]">
       <style>{`
        @keyframes fadeSlideBlurIn {
          0% { opacity: 0; transform: translateY(20px); filter: blur(10px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes scrollWheel {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }
        .animate-enter { animation: fadeSlideBlurIn 1.0s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
        .animate-scroll-wheel { animation: scrollWheel 1.5s infinite; }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-1000 { animation-delay: 1000ms; }
      `}</style>
      
      {/* Real-time Score HUD */}
      <div className="absolute top-24 right-8 z-30 flex flex-col items-end pointer-events-none mix-blend-difference animate-enter">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 opacity-70">Max Cluster Size</div>
          <div className="text-5xl font-black font-mono text-slate-900 dark:text-white transition-all duration-300 tabular-nums">
              <span ref={liveScoreRef}>0</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-2 font-mono bg-white/10 dark:bg-black/10 backdrop-blur-sm px-2 py-1 rounded border border-white/5">
              SESSION BEST: <span className="text-violet-600 dark:text-violet-400 font-bold">{maxScore}</span>
          </div>
      </div>

      {/* Background Gradients (Atmosphere) */}
      <div className="absolute inset-0 pointer-events-none transition-opacity duration-1000">
          {darkMode ? (
            <>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]"></div>
              <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-950/20 rounded-full blur-[100px]"></div>
            </>
          ) : (
            <>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-200/20 rounded-full blur-[100px] mix-blend-multiply"></div>
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[80px]"></div>
              <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[80px]"></div>
            </>
          )}
      </div>

      {/* Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
      
      {/* Content - Removed max-w-7xl constraint to ensure absolute viewport centering, added w-full and px-4 */}
      <div className="relative z-10 w-full px-4 flex flex-col items-center justify-center text-center">
        
        {/* Tag */}
        <div className="inline-flex items-center px-4 py-2 bg-white/70 dark:bg-white/5 backdrop-blur-md border border-violet-200/60 dark:border-white/10 rounded-full shadow-sm mb-8 animate-enter hover:shadow-md transition-all cursor-default group mx-auto">
          <Sparkles size={16} className="text-violet-600 dark:text-violet-400 mr-2 group-hover:rotate-12 transition-transform" />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 tracking-wide font-display">AI-Native Unstructured Data Engine</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight mb-8 leading-[1.1] animate-enter delay-100 max-w-5xl mx-auto font-display">
          从文档
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 via-blue-600 to-violet-600 dark:from-violet-400 dark:via-blue-400 dark:to-violet-400 animate-gradient-x">
             到数据
          </span>
        </h1>
        
        {/* Description */}
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-enter delay-200 font-light">
          Xer 重新定义文档处理。基于 <span className="font-semibold text-slate-700 dark:text-slate-200 font-display">ACE 架构</span> 与 <span className="font-semibold text-slate-700 dark:text-slate-200 font-display">TAI 可信协议</span>，为企业构建<br className="hidden sm:block" /><span className="whitespace-nowrap">无幻觉</span>、可追溯、专家级的非结构化数据中台。
        </p>

        {/* New Premium 3D Magnetic Buttons (Optimized) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full sm:w-auto animate-enter delay-300 perspective-1000 mx-auto">
          
          {/* Primary CTA */}
          <PremiumButton 
            text="查看产品" 
            primary={true}
            onClick={() => {
              const el = document.getElementById('products');
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            icon={<ArrowRight size={20} />}
          />
          
          {/* Secondary CTA */}
          <PremiumButton 
            text="了解核心能力" 
            primary={false}
            onClick={() => {
              const el = document.getElementById('capabilities');
              if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }
            }}
            icon={<PlayCircle size={20} />}
          />

        </div>
        
        {/* Stats / Trust Badges */}
        <div className="mt-20 flex items-center justify-center gap-8 animate-enter delay-300 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 mx-auto">
           <div className="flex items-center space-x-2">
              <Binary size={18} className="text-violet-500 dark:text-violet-400"/>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-400 font-display">100B+ Token Training</span>
           </div>
           <div className="w-px h-4 bg-slate-300 dark:bg-slate-700"></div>
           <div className="flex items-center space-x-2">
              <BoxSelect size={18} className="text-blue-500 dark:text-blue-400"/>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-400 font-display">Multimodal Parsing</span>
           </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator - Centering Fix */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center z-20 pointer-events-none">
          <div 
             className="pointer-events-auto cursor-pointer animate-enter delay-1000"
             onClick={() => {
               const el = document.getElementById('capabilities');
               if (el) {
                 const y = el.getBoundingClientRect().top + window.scrollY - 100;
                 window.scrollTo({ top: y, behavior: 'smooth' });
               }
             }}
          >
              <div className="flex flex-col items-center gap-3 group">
                  <div className="w-[26px] h-[42px] rounded-full border-2 border-slate-300 dark:border-slate-600 flex justify-center p-1 group-hover:border-violet-500 dark:group-hover:border-violet-400 transition-colors bg-white/50 dark:bg-black/20 backdrop-blur-sm shadow-sm">
                      <div className="w-1 h-1.5 bg-slate-400 dark:bg-slate-400 rounded-full group-hover:bg-violet-500 dark:group-hover:bg-violet-400 animate-scroll-wheel"></div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500 group-hover:text-violet-500 dark:group-hover:text-violet-400 transition-colors font-semibold">Scroll</span>
              </div>
          </div>
      </div>
      
      {/* Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50 dark:from-slate-900 to-transparent pointer-events-none z-10"></div>
    </div>
  );
};

export default Hero;
