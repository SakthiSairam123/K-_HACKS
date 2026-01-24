import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Building2, TrendingUp, PieChart, Loader2 } from 'lucide-react';
import BrandTable from '@/components/brand/BrandTable';
import { Skeleton } from '@/components/ui/skeleton';

export default function Brand() {
  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const brandList = await base44.entities.Brand.list('-compliance_rate', 50);
      if (brandList.length === 0) {
        // Sample data for demonstration
        return [
          { id: '1', company_name: 'Coca-Cola', compliance_rate: 95, total_billboards: 48, authorized_count: 46, unauthorized_count: 2 },
          { id: '2', company_name: 'Samsung', compliance_rate: 88, total_billboards: 35, authorized_count: 31, unauthorized_count: 4 },
          { id: '3', company_name: 'Nike', compliance_rate: 92, total_billboards: 28, authorized_count: 26, unauthorized_count: 2 },
          { id: '4', company_name: 'Apple', compliance_rate: 100, total_billboards: 22, authorized_count: 22, unauthorized_count: 0 },
          { id: '5', company_name: 'McDonald\'s', compliance_rate: 78, total_billboards: 42, authorized_count: 33, unauthorized_count: 9 },
          { id: '6', company_name: 'Amazon', compliance_rate: 85, total_billboards: 18, authorized_count: 15, unauthorized_count: 3 },
          { id: '7', company_name: 'Google', compliance_rate: 98, total_billboards: 15, authorized_count: 15, unauthorized_count: 0 },
          { id: '8', company_name: 'Tesla', compliance_rate: 100, total_billboards: 8, authorized_count: 8, unauthorized_count: 0 },
          { id: '9', company_name: 'Local Retail', compliance_rate: 45, total_billboards: 32, authorized_count: 14, unauthorized_count: 18 },
          { id: '10', company_name: 'City Mall', compliance_rate: 62, total_billboards: 25, authorized_count: 16, unauthorized_count: 9 }
        ];
      }
      return brandList;
    }
  });

  const totalBillboards = brands?.reduce((sum, b) => sum + (b.total_billboards || 0), 0) || 0;
  const avgCompliance = brands?.length 
    ? Math.round(brands.reduce((sum, b) => sum + (b.compliance_rate || 0), 0) / brands.length) 
    : 0;
  const highCompliant = brands?.filter(b => (b.compliance_rate || 0) >= 80).length || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-violet-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Brand Tracking</h1>
              <p className="text-white/80 text-sm">Compliance by company</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-2">
              <Building2 className="w-4 h-4 text-violet-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{brands?.length || 0}</p>
            <p className="text-xs text-slate-500">Companies</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{avgCompliance}%</p>
            <p className="text-xs text-slate-500">Avg. Compliance</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-4 shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-slate-800">{totalBillboards}</p>
            <p className="text-xs text-slate-500">Total Billboards</p>
          </motion.div>
        </div>

        {/* Brand Table */}
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-16 rounded-xl" />
            <Skeleton className="h-80 rounded-xl" />
          </div>
        ) : (
          <BrandTable brands={brands} />
        )}
      </div>
    </div>
  );
}