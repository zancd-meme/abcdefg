
import React, { useRef, useState } from 'react';
import { 
  X, Clock, PlayCircle, Youtube, Terminal, Crosshair 
} from 'lucide-react';
import { GameDef } from './constants';

const Game3DCard: React.FC<{ game: GameDef }> = ({ game }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const maxDeg = 10;
    
    const rotateX = ((y - centerY) / centerY) * -maxDeg;
    const rotateY = ((x - centerX) / centerX) * maxDeg;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const handleCardClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setRotate({ x: 0, y: 0 });
    }
  };

  const handleLaunch = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (game.url) {
      window.open(game.url, '_blank');
    } else {
      alert(`正在启动: ${game.title}...\n(演示功能)`);
    }
  };

  const handleWatchIntro = (e: React.MouseEvent) => {
      e.stopPropagation();
      alert(`播放玩法介绍视频: ${game.title}\n(演示功能)`);
  }

  const handleBackClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsFlipped(false);
  }

  return (
    <div 
      className="group relative w-full h-72 perspective-1000 cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      <div 
        ref={cardRef}
        className="w-full h-full relative preserve-3d transition-all duration-500 ease-out"
        style={{
          transform: `rotateX(${isFlipped ? 0 : rotate.x}deg) rotateY(${isFlipped ? 180 : rotate.y}deg)`,
        }}
      >
        {/* Front Face */}
        <div 
          className={`
            absolute inset-0 backface-hidden rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-xl border border-white/10
            bg-gradient-to-br ${game.gradient}
          `}
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay"></div>
          
          {/* Playtime Badge */}
          <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-white flex items-center border border-white/10">
             <Clock size={10} className="mr-1"/> {game.avgPlayTime}m Avg
          </div>

          <div className="relative z-10 transform transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2">
            <div className="mb-4 text-white drop-shadow-md">{game.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2 drop-shadow-md">{game.title}</h3>
            <p className="text-white/80 text-xs font-medium px-2">{game.metaphor}</p>
          </div>
          
          <div className="absolute bottom-4 text-[10px] text-white/60 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
             Click for Details
          </div>
        </div>

        {/* Back Face */}
        <div 
          className="absolute inset-0 backface-hidden rounded-2xl bg-[#1e1e1e] border border-slate-700 shadow-2xl rotate-y-180 overflow-hidden flex flex-col"
          style={{ transform: 'rotateY(180deg)' }}
        >
           <div className="flex justify-end p-3 relative z-20">
              <button 
                onClick={handleBackClick}
                className="text-slate-500 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={16}/>
              </button>
           </div>

           <div 
             className="flex-1 overflow-y-auto custom-scrollbar px-6 pb-6 pt-0 relative z-10 flex flex-col"
             onWheel={(e) => e.stopPropagation()} 
           >
              <h4 className="text-base font-bold text-white mb-2 flex items-center">
                 <Terminal size={14} className="mr-2 text-violet-400"/> Game Intro
              </h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                 {game.intro}
              </p>
              
              <h4 className="text-xs font-bold text-slate-300 mb-2 flex items-center">
                 <Crosshair size={12} className="mr-2 text-blue-400"/> Highlights
              </h4>
              <ul className="space-y-1 mb-auto">
                 {game.highlights.map((h, i) => (
                    <li key={i} className="text-[10px] text-slate-500 flex items-start">
                       <span className="w-1 h-1 rounded-full bg-slate-600 mt-1.5 mr-2 flex-shrink-0"></span>
                       {h}
                    </li>
                 ))}
              </ul>

              <div className="mt-4 grid grid-cols-2 gap-3">
                 <button 
                    onClick={handleWatchIntro}
                    className="flex items-center justify-center py-2 bg-slate-800 text-white rounded font-bold text-xs hover:bg-slate-700 border border-slate-600 transition-colors"
                 >
                    <Youtube size={14} className="mr-2"/> 玩法介绍
                 </button>
                 <button 
                    onClick={handleLaunch}
                    className="flex items-center justify-center py-2 bg-white text-black rounded font-bold text-xs hover:bg-gray-200 shadow-lg transition-transform active:scale-95"
                 >
                    <PlayCircle size={14} className="mr-2"/> 开始游戏
                 </button>
              </div>
           </div>
           
           <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${game.gradient} rounded-full blur-3xl opacity-20 pointer-events-none`}></div>
        </div>
      </div>
    </div>
  );
};

export default Game3DCard;
