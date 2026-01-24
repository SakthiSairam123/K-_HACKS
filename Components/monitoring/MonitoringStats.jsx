import React from 'react';
import { motion } from 'framer-motion';
import { Eye, AlertTriangle, MessageSquare, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MonitoringStats({ stats }) {
  const items = [
    {
      label: 'Monitored',
      value: stats?.total || 0,
      icon: Eye,
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      label: 'Violations',
      value: stats?.violations || 0,
      icon: AlertTriangle,
      gradient: 'from-red-500 to-rose-600'
    },
    {
      label: 'Complaints',
      value: stats?.complaints || 0,
      icon: MessageSquare,
      gradient: 'from-amber-500 to-orange-600'
    },
    {
      label: 'Under Review',
      value: stats?.underReview || 0,
      icon: Clock,
      gradient: 'from-purple-500 to-violet-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={cn(
            "rounded-2xl p-5 bg-gradient-to-br text-white",
            item.gradient
          )}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-xs font-medium uppercase tracking-wider">
                {item.label}
              </p>
              <p className="text-3xl font-bold mt-1">{item.value}</p>
            </div>
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <item.icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}