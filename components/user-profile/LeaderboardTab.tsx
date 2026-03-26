
import React, { useState, useEffect } from 'react';
import { 
  Crown, Loader2, Trophy, Clock, User 
} from 'lucide-react';
import { authService, LeaderboardEntry, GameType } from '../../services/authService';
import { GAMES, getGameIcon } from './constants';
import { LoginResponseData } from '../../services/authService';

interface LeaderboardTabProps {
  currentUser: LoginResponseData;
}

const LeaderboardTab: React.FC<LeaderboardTabProps> = ({ currentUser }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [leaderboardGameId, setLeaderboardGameId] = useState<number>(1);
  const [isLeaderboardLoading, setIsLeaderboardLoading] = useState(false);

  // Construct dynamic game types for leaderboard
  const gameTypes: GameType[] = [
      { gameTypeId: 1, gameName: '首页：粒子风暴' },
      ...GAMES.map(g => ({ gameTypeId: g.gameTypeId, gameName: g.title }))
  ];

  useEffect(() => {
    fetchLeaderboard(leaderboardGameId);
  }, [leaderboardGameId]);

  const fetchLeaderboard = async (gameTypeId: number) => {
    setIsLeaderboardLoading(true);
    try {
        const list = await authService.getLeaderboard(gameTypeId);
        setLeaderboard(list);
    } catch (error) {
        console.error("Error fetching leaderboard", error);
        setLeaderboard([]);
    } finally {
        setIsLeaderboardLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-full flex flex-col">
      {/* Header & Filter */}
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/50 rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
                <Crown size={28} className="mr-3 text-yellow-500"/>
                全球英雄榜 Global Rankings
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
            {gameTypes.map(type => (
                <button
                  key={type.gameTypeId}
                  onClick={() => setLeaderboardGameId(type.gameTypeId)}
                  className={`
                      flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all
                      ${leaderboardGameId === type.gameTypeId 
                        ? 'bg-slate-900 text-white shadow-md' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'}
                  `}
                >
                  {getGameIcon(type.gameTypeId)}
                  <span>{type.gameName}</span>
                </button>
            ))}
          </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-auto p-6 custom-scrollbar bg-slate-50/30">
          {isLeaderboardLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="animate-spin text-violet-500" size={48} />
                <p className="text-sm text-slate-400 font-medium">Loading rankings...</p>
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <Trophy size={64} className="text-slate-300 mb-4"/>
                <p className="text-slate-500">暂无排名数据 (No Data)</p>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto space-y-3">
                {leaderboard.map((entry, index) => (
                  <div 
                    key={index}
                    className={`
                        flex items-center p-5 rounded-2xl border transition-all transform hover:-translate-y-1 hover:shadow-lg
                        ${entry.username === currentUser.username 
                          ? 'bg-violet-50 border-violet-200 ring-1 ring-violet-200 z-10' 
                          : 'bg-white border-slate-100 hover:border-slate-300'}
                    `}
                  >
                      {/* Rank Badge */}
                      <div className="w-16 flex-shrink-0 flex justify-center">
                        {index === 0 ? (
                            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white font-black shadow-lg shadow-yellow-200 text-xl">1</div>
                        ) : index === 1 ? (
                            <div className="w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center text-white font-black shadow-lg text-xl">2</div>
                        ) : index === 2 ? (
                            <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center text-white font-black shadow-lg text-xl">3</div>
                        ) : (
                            <span className="text-lg font-bold text-slate-400">#{index + 1}</span>
                        )}
                      </div>

                      {/* Avatar */}
                      <div className="w-14 h-14 rounded-full bg-slate-200 flex-shrink-0 overflow-hidden mx-6 border-2 border-white shadow-sm">
                        {entry.avatar ? <img src={entry.avatar} className="w-full h-full object-cover"/> : <User className="w-full h-full p-3 text-slate-400"/>}
                      </div>

                      {/* User Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3 mb-1">
                            <span className="text-base font-bold text-slate-900 truncate">{entry.nickname}</span>
                            {entry.username === currentUser.username && (
                              <span className="text-[10px] bg-violet-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">You</span>
                            )}
                        </div>
                        <div className="flex items-center text-xs text-slate-400 font-mono">
                            <Clock size={12} className="mr-1"/> {new Date(entry.timestamp).toLocaleString()}
                        </div>
                      </div>

                      {/* Score */}
                      <div className="text-right px-4">
                        <div className="text-3xl font-black text-slate-900 font-mono tracking-tight">{entry.score.toLocaleString()}</div>
                        <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{leaderboardGameId === 1 ? 'Cluster Size' : 'Play Count'}</div>
                      </div>
                  </div>
                ))}
            </div>
          )}
      </div>
    </div>
  );
};

export default LeaderboardTab;
