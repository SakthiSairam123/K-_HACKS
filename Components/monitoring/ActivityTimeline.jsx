import React from 'react';
import { motion } from 'framer-motion';
import { 
  Scan, AlertTriangle, MessageSquare, Award, Clock 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const activityIcons = {
  detection: { icon: Scan, color: 'bg-blue-100 text-blue-600' },
  violation: { icon: AlertTriangle, color: 'bg-red-100 text-red-600' },
  complaint: { icon: MessageSquare, color: 'bg-amber-100 text-amber-600' },
  review: { icon: Clock, color: 'bg-purple-100 text-purple-600' },
  achievement: { icon: Award, color: 'bg-emerald-100 text-emerald-600' }
};

export default function ActivityTimeline({ activities }) {
  if (!activities || activities.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-100 text-center">
        <Clock className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <p className="text-slate-500">No recent activities</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
      <h3 className="font-semibold text-slate-800 mb-4">Recent Activities</h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => {
          const config = activityIcons[activity.activity_type] || activityIcons.detection;
          const Icon = config.icon;
          
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className={cn("p-2 rounded-xl flex-shrink-0", config.color)}>
                <Icon className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-800 font-medium">
                  {activity.description}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-500">
                    {activity.created_date 
                      ? format(new Date(activity.created_date), 'MMM d, h:mm a')
                      : 'Just now'
                    }
                  </span>
                  {activity.points_earned > 0 && (
                    <span className="text-xs font-medium text-emerald-600">
                      +{activity.points_earned} pts
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}