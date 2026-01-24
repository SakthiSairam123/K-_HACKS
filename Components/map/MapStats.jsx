import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MapStats({ authorized, unauthorized, total }) {
  const stats = [
    {
      label: 'Authorized',
      value: authorized,
      icon: CheckCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      label: 'Unauthorized',
      value: unauthorized,
      icon: XCircle,
      color: 'text-red-600',
      bg: 'bg-red-50'
    },
    {
      label: 'Total Locations',
      value: total,
      icon: MapPin,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50'
    }
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl p-4 shadow-lg shadow-slate-200/50 border border-slate-100"
        >
          <div className={cn("p-2 rounded-lg w-fit mb-2", stat.bg)}>
            <stat.icon className={cn("w-4 h-4", stat.color)} />
          </div>
          <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
          <p className="text-xs text-slate-500">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}