
import React from 'react';
import { GAMES } from './constants';
import Game3DCard from './Game3DCard';

const GamesTab: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg shadow-violet-900/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">能力训练场 (Capability Arena)</h2>
            <p className="text-violet-100 max-w-2xl text-lg">
                通过交互式微游戏提升您对文档结构化、逻辑推理的直觉。每一个高分都意味着您距离成为一名优秀的“数据架构师”更近一步。
            </p>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
          {GAMES.map(game => (
            <Game3DCard key={game.id} game={game} />
          ))}
      </div>
    </div>
  );
};

export default GamesTab;
