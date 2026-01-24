import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Award, FileText, Zap, Calendar, User, LayoutDashboard, Activity, Trophy } from 'lucide-react';
import MetricCard from '@/components/dashboard/MetricCard';
import LeaderboardChart from '@/components/dashboard/LeaderboardChart';
import AchievementCard from '@/components/dashboard/AchievementCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const defaultAchievements = [
  { id: '1', title: 'First Detection', icon: 'target', progress: 100 },
  { id: '2', title: 'Early Bird', icon: 'zap', progress: 100 },
  { id: '3', title: 'Vigilant Observer', icon: 'trophy', progress: 75 },
  { id: '4', title: 'Risk Hunter', icon: 'shield', progress: 50 },
  { id: '5', title: 'Master Detective', icon: 'crown', progress: 30 },
  { id: '6', title: 'Community Champion', icon: 'star', progress: 10 }
];

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: userStats, isLoading: statsLoading } = useQuery({
    queryKey: ['userStats', user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      const stats = await base44.entities.UserStats.filter({ user_email: user.email });
      return stats[0] || {
        total_points: 250,
        reports_submitted: 12,
        current_level: 3,
        monthly_points: 85,
        achievements: defaultAchievements
      };
    },
    enabled: !!user?.email
  });

  const { data: leaderboard, isLoading: leaderboardLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const allStats = await base44.entities.UserStats.list('-total_points', 6);
      if (allStats.length === 0) {
        return [
          { name: 'Alice', points: 1250, isCurrentUser: false },
          { name: 'Bob', points: 980, isCurrentUser: false },
          { name: 'You', points: 250, isCurrentUser: true },
          { name: 'Charlie', points: 220, isCurrentUser: false },
          { name: 'Diana', points: 180, isCurrentUser: false }
        ];
      }
      return allStats.map(stat => ({
        name: stat.user_email?.split('@')[0] || 'User',
        points: stat.total_points || 0,
        isCurrentUser: stat.user_email === user?.email
      }));
    }
  });

  const stats = userStats || {
    total_points: 250,
    reports_submitted: 12,
    current_level: 3,
    monthly_points: 85
  };

  const achievements = userStats?.achievements || defaultAchievements;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 pt-12 pb-6 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-white/80 text-sm">Welcome back,</p>
              <h1 className="text-2xl font-bold text-white">
                {user?.full_name || 'Inspector'}
              </h1>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 -mt-2">
        {/* Tabs Navigation */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full bg-white/80 backdrop-blur-sm shadow-lg border border-white/20 p-1 h-auto mb-6">
            <TabsTrigger 
              value="overview" 
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg py-2.5"
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="activity" 
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg py-2.5"
            >
              <Activity className="w-4 h-4 mr-2" />
              Activity
            </TabsTrigger>
            <TabsTrigger 
              value="achievements" 
              className="flex-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white rounded-lg py-2.5"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Awards
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-0">
        {/* Metric Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <MetricCard
            title="Total Points"
            value={stats.total_points?.toLocaleString() || '0'}
            icon={Award}
            gradient="from-indigo-500 to-purple-600"
            delay={0}
          />
          <MetricCard
            title="Reports"
            value={stats.reports_submitted || '0'}
            icon={FileText}
            gradient="from-emerald-500 to-teal-600"
            delay={0.1}
          />
          <MetricCard
            title="Level"
            value={stats.current_level || '1'}
            icon={Zap}
            gradient="from-amber-500 to-orange-600"
            delay={0.2}
          />
          <MetricCard
            title="This Month"
            value={`+${stats.monthly_points || 0}`}
            icon={Calendar}
            gradient="from-pink-500 to-rose-600"
            delay={0.3}
          />
        </div>

          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="mt-0">
            {/* Leaderboard Chart */}
            {leaderboardLoading ? (
              <Skeleton className="h-80 rounded-3xl mb-6" />
            ) : (
              <div className="mb-6">
                <LeaderboardChart data={leaderboard || []} currentUserEmail={user?.email} />
              </div>
            )}
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Your Achievements</h2>
                <span className="text-sm text-slate-500">
                  {achievements.filter(a => a.progress >= 100).length} / {achievements.length} unlocked
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <AchievementCard 
                    key={achievement.id} 
                    achievement={achievement} 
                    index={index} 
                  />
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}