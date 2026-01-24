import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Activity, RefreshCw, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MonitoringStats from '@/components/monitoring/MonitoringStats';
import ActivityTimeline from '@/components/monitoring/ActivityTimeline';
import { Skeleton } from '@/components/ui/skeleton';

export default function Monitoring() {
  const { data: reports, isLoading: reportsLoading, refetch: refetchReports } = useQuery({
    queryKey: ['monitoringReports'],
    queryFn: async () => {
      const allReports = await base44.entities.BillboardReport.list('-created_date', 100);
      return allReports;
    }
  });

  const { data: activities, isLoading: activitiesLoading, refetch: refetchActivities } = useQuery({
    queryKey: ['recentActivities'],
    queryFn: async () => {
      const recentActivities = await base44.entities.Activity.list('-created_date', 10);
      if (recentActivities.length === 0) {
        // Sample activities for demonstration
        return [
          { id: '1', activity_type: 'detection', description: 'New billboard detected near City Center', points_earned: 25, created_date: new Date().toISOString() },
          { id: '2', activity_type: 'violation', description: 'Unauthorized hoarding reported on Main Street', points_earned: 50, created_date: new Date(Date.now() - 3600000).toISOString() },
          { id: '3', activity_type: 'achievement', description: 'Achieved "Vigilant Observer" badge', points_earned: 100, created_date: new Date(Date.now() - 7200000).toISOString() },
          { id: '4', activity_type: 'review', description: 'Billboard #A2847 marked for review', points_earned: 0, created_date: new Date(Date.now() - 10800000).toISOString() },
          { id: '5', activity_type: 'complaint', description: 'Safety complaint filed for tilted billboard', points_earned: 35, created_date: new Date(Date.now() - 14400000).toISOString() },
        ];
      }
      return recentActivities;
    }
  });

  const stats = {
    total: reports?.length || 45,
    violations: reports?.filter(r => r.compliance_status === 'unauthorized').length || 12,
    complaints: reports?.filter(r => r.status === 'violation').length || 8,
    underReview: reports?.filter(r => r.status === 'under_review').length || 5
  };

  const handleRefresh = () => {
    refetchReports();
    refetchActivities();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Monitoring</h1>
                <p className="text-white/80 text-sm">Real-time billboard tracking</p>
              </div>
            </div>
            <Button
              onClick={handleRefresh}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-6">
        {/* Monitoring Stats */}
        {reportsLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-2xl" />
            ))}
          </div>
        ) : (
          <MonitoringStats stats={stats} />
        )}

        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Activities</h2>
          {activitiesLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 rounded-xl" />
              ))}
            </div>
          ) : (
            <ActivityTimeline activities={activities} />
          )}
        </motion.div>

        {/* Quick Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-5 text-white"
        >
          <h3 className="font-semibold mb-4">Monthly Overview</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-slate-400 text-xs">New Reports</p>
              <p className="text-2xl font-bold">+24</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs">Resolved Issues</p>
              <p className="text-2xl font-bold text-emerald-400">18</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs">Avg Response Time</p>
              <p className="text-2xl font-bold">2.4h</p>
            </div>
            <div>
              <p className="text-slate-400 text-xs">Compliance Rate</p>
              <p className="text-2xl font-bold text-amber-400">78%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}