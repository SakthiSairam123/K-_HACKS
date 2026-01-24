import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function MetricCard({ title, value, icon: Icon, gradient, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-4 min-h-[120px]",
        "bg-gradient-to-br shadow-lg shadow-slate-200/50",
        gradient
      )}
    >
      <div className="absolute top-0 right-0 w-24 h-24 opacity-20">
        <div className="absolute top-4 right-4">
          <Icon className="w-16 h-16 text-white" />
        </div>
      </div>
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <Icon className="w-4 h-4 text-white" />
          </div>
        </div>
        
        <div className="mt-auto">
          <p className="text-white/80 text-xs font-medium uppercase tracking-wider">
            {title}
          </p>
          <h3 className="text-2xl font-bold text-white mt-1">
            {value}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}