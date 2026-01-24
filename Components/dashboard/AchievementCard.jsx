import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, Star, Zap, Target, Award, Shield, Flame, Crown 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

const iconMap = {
  trophy: Trophy,
  star: Star,
  zap: Zap,
  target: Target,
  award: Award,
  shield: Shield,
  flame: Flame,
  crown: Crown,
};

const gradientMap = {
  trophy: 'from-amber-400 to-orange-500',
  star: 'from-yellow-400 to-amber-500',
  zap: 'from-blue-400 to-indigo-500',
  target: 'from-emerald-400 to-teal-500',
  award: 'from-purple-400 to-violet-500',
  shield: 'from-slate-400 to-slate-600',
  flame: 'from-red-400 to-orange-500',
  crown: 'from-yellow-500 to-amber-600',
};

export default function AchievementCard({ achievement, index }) {
  const Icon = iconMap[achievement.icon] || Trophy;
  const gradient = gradientMap[achievement.icon] || 'from-slate-400 to-slate-600';
  const isUnlocked = achievement.progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={cn(
        "relative rounded-2xl p-4 border transition-all duration-300",
        isUnlocked 
          ? "bg-white border-slate-100 shadow-lg shadow-slate-200/50" 
          : "bg-slate-50 border-slate-200/50 opacity-60"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "p-3 rounded-xl bg-gradient-to-br",
          isUnlocked ? gradient : "from-slate-300 to-slate-400"
        )}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className={cn(
            "font-semibold text-sm",
            isUnlocked ? "text-slate-800" : "text-slate-500"
          )}>
            {achievement.title}
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {isUnlocked ? 'Unlocked!' : `${achievement.progress}% complete`}
          </p>
          
          {!isUnlocked && (
            <Progress 
              value={achievement.progress} 
              className="h-1.5 mt-2 bg-slate-200"
            />
          )}
        </div>

        {isUnlocked && (
          <div className="absolute top-2 right-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        )}
      </div>
    </motion.div>
  );
}