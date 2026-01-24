import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const rankIcons = [Crown, Medal, Star];
const rankColors = [
  'bg-gradient-to-br from-amber-400 to-yellow-500',
  'bg-gradient-to-br from-slate-300 to-slate-400',
  'bg-gradient-to-br from-amber-600 to-orange-600'
];

export default function UserRanking({ users, currentUserEmail }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
          <Trophy className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800">Community Leaderboard</h3>
          <p className="text-xs text-slate-500">Top contributors this month</p>
        </div>
      </div>

      <div className="space-y-3">
        {users?.map((user, index) => {
          const isTopThree = index < 3;
          const isCurrentUser = user.user_email === currentUserEmail;
          const RankIcon = rankIcons[index] || Star;

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl transition-all duration-300",
                isCurrentUser 
                  ? "bg-indigo-50 border border-indigo-200" 
                  : "bg-slate-50 hover:bg-slate-100"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold",
                isTopThree ? rankColors[index] : "bg-slate-300"
              )}>
                {isTopThree ? (
                  <RankIcon className="w-5 h-5" />
                ) : (
                  <span className="text-sm">{index + 1}</span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className={cn(
                  "font-medium truncate",
                  isCurrentUser ? "text-indigo-700" : "text-slate-800"
                )}>
                  {user.user_email?.split('@')[0]}
                  {isCurrentUser && (
                    <span className="ml-2 text-xs text-indigo-500">(You)</span>
                  )}
                </p>
                <p className="text-xs text-slate-500">
                  Level {user.current_level || 1} • {user.reports_submitted || 0} reports
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-800">{user.total_points?.toLocaleString() || 0}</p>
                <p className="text-xs text-slate-500">points</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}