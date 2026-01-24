import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ChevronRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const levelThresholds = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500];

export default function LevelProgress({ stats }) {
  const currentLevel = stats?.current_level || 1;
  const totalPoints = stats?.total_points || 0;
  
  const currentThreshold = levelThresholds[currentLevel - 1] || 0;
  const nextThreshold = levelThresholds[currentLevel] || levelThresholds[levelThresholds.length - 1];
  
  const progressInLevel = totalPoints - currentThreshold;
  const pointsNeeded = nextThreshold - currentThreshold;
  const progressPercent = Math.min((progressInLevel / pointsNeeded) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-6 text-white"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-white/80 text-sm">Current Level</p>
            <p className="text-3xl font-bold">Level {currentLevel}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-white/80 text-sm">Total Points</p>
          <p className="text-2xl font-bold">{totalPoints.toLocaleString()}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-white/80">Progress to Level {currentLevel + 1}</span>
          <span className="text-sm font-medium">
            {progressInLevel} / {pointsNeeded} pts
          </span>
        </div>
        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-white rounded-full"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-white/80 text-sm">
        <span>{nextThreshold - totalPoints} points to next level</span>
        <ChevronRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}
