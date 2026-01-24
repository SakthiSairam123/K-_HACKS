import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Gamepad2, Gift, Target, Flame } from 'lucide-react';
import LevelProgress from '@/components/game/LevelProgress';
import UserRanking from '@/components/game/UserRanking';
import AchievementCard from '@/components/dashboard/AchievementCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const allAchievements = [
  { id: '1', title: 'First Steps', icon: 'target', progress: 100, description: 'Submit your first report' },
  { id: '2', title: 'Early Bird', icon: 'zap', progress: 100, description: 'Report a billboard before 6 AM' },
  { id: '3', title: 'Vigilant Observer', icon: 'trophy', progress: 100, description: 'Submit 10 reports' },
  { id: '4', title: 'Risk Hunter', icon: 'shield', progress: 75, description: 'Identify 5 high-risk billboards' },
  { id: '5', title: 'Street Expert', icon: 'star', progress: 60, description: 'Cover 20 different locations' },
  { id: '6', title: 'Community Champion', icon: 'crown', progress: 45, description: 'Reach top 10 on leaderboard' },
  { id: '7', title: 'Safety Advocate', icon: 'flame', progress: 30, description: 'Report 10 violations' },
  { id: '8', title: 'Master Detective', icon: 'award', progress: 15, description: 'Reach Level 10' }
];

export default function Game() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ['gameStats', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const stats = await base44.entities.UserStats.filter({ user_email: user.email });
      return stats[0] || {
        total_points: 850,
        reports_submitted: 28,
        current_level: 5,
        monthly_points: 320,
        achievements: allAchievements
      };
    },
    enabled: !!user?.email
  });

  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery({
    queryKey: ['gameLeaderboard'],
    queryFn: async () => {
      const allStats = await base44.entities.UserStats.list('-total_points', 20);
      if (allStats.length === 0) {
        return [
          { id: '1', user_email: 'champion@demo.com', total_points: 2850, current_level: 9, reports_submitted: 78 },
          { id: '2', user_email: 'expert@demo.com', total_points: 2340, current_level: 8, reports_submitted: 65 },
          { id: '3', user_email: 'hunter@demo.com', total_points: 1980, current_level: 7, reports_submitted: 52 },
          { id: '4', user_email: 'observer@demo.com', total_points: 1450, current_level: 6, reports_submitted: 41 },
          { id: '5', user_email: user?.email || 'you@demo.com', total_points: 850, current_level: 5, reports_submitted: 28 },
          { id: '6', user_email: 'newbie@demo.com', total_points: 420, current_level: 3, reports_submitted: 15 },
          { id: '7', user_email: 'starter@demo.com', total_points: 180, current_level: 2, reports_submitted: 8 }
        ];
      }
      return allStats;
    }
  });

  const stats = userStats || {
    total_points: 850,
    reports_submitted: 28,
    current_level: 5,
    monthly_points: 320
  };

  const achievements = userStats?.achievements || allAchievements;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-pink-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-orange-500 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Game Hub</h1>
              <p className="text-white/80 text-sm">Earn points & compete</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-6">
        {/* Level Progress */}
        {statsLoading ? (
          <Skeleton className="h-44 rounded-2xl" />
        ) : (
          <LevelProgress stats={stats} />
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 text-center shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <Target className="w-5 h-5 text-indigo-500 mx-auto mb-2" />
            <p className="text-xl font-bold text-slate-800">{stats.reports_submitted}</p>
            <p className="text-xs text-slate-500">Reports</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 text-center shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <Gift className="w-5 h-5 text-emerald-500 mx-auto mb-2" />
            <p className="text-xl font-bold text-slate-800">
              {achievements.filter(a => a.progress >= 100).length}
            </p>
            <p className="text-xs text-slate-500">Badges</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-4 text-center shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <Flame className="w-5 h-5 text-orange-500 mx-auto mb-2" />
            <p className="text-xl font-bold text-slate-800">7</p>
            <p className="text-xs text-slate-500">Day Streak</p>
          </motion.div>
        </div>

        {/* Tabs for Leaderboard & Achievements */}
        <Tabs defaultValue="leaderboard" className="w-full">
          <TabsList className="w-full grid grid-cols-2 bg-slate-100 rounded-xl p-1 mb-4">
            <TabsTrigger 
              value="leaderboard" 
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Leaderboard
            </TabsTrigger>
            <TabsTrigger 
              value="achievements"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Achievements
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leaderboard" className="mt-0">
            {leaderboardLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <Skeleton key={i} className="h-20 rounded-xl" />
                ))}
              </div>
            ) : (
              <UserRanking users={leaderboard} currentUserEmail={user?.email} />
            )}
          </TabsContent>

          <TabsContent value="achievements" className="mt-0">
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement, index) => (
                <AchievementCard 
                  key={achievement.id} 
                  achievement={achievement} 
                  index={index} 
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Rewards Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-5 border border-amber-200"
        >
          <h3 className="font-semibold text-amber-800 mb-2">How to Earn Points</h3>
          <ul className="space-y-2 text-sm text-amber-700">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              +25 pts for each billboard detection
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              +50 pts for identifying violations
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              +100 pts for unlocking achievements
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Bonus points for consecutive daily reports
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}