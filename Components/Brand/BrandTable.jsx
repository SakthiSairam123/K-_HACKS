import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, ArrowUpDown, TrendingUp, TrendingDown, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

export default function BrandTable({ brands }) {
  const [sortField, setSortField] = useState('compliance_rate');
  const [sortDir, setSortDir] = useState('desc');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const filteredBrands = brands
    ?.filter(brand => 
      brand.company_name?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = a[sortField] || 0;
      const bVal = b[sortField] || 0;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });

  const getComplianceColor = (rate) => {
    if (rate >= 80) return 'text-emerald-600 bg-emerald-50';
    if (rate >= 50) return 'text-amber-600 bg-amber-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden">
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Brand Compliance</h3>
            <p className="text-xs text-slate-500">Track compliance by company</p>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search companies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 rounded-xl border-slate-200"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50">
              <th className="text-left py-4 px-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Company
              </th>
              <th className="text-left py-4 px-5">
                <button 
                  onClick={() => handleSort('compliance_rate')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700"
                >
                  Compliance Rate
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="text-left py-4 px-5">
                <button 
                  onClick={() => handleSort('total_billboards')}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-700"
                >
                  Total Billboards
                  <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredBrands?.map((brand, index) => (
              <motion.tr
                key={brand.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-t border-slate-100 hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <span className="text-sm font-bold text-slate-600">
                        {brand.company_name?.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-slate-800">{brand.company_name}</span>
                  </div>
                </td>
                <td className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-24">
                      <Progress 
                        value={brand.compliance_rate || 0} 
                        className="h-2"
                      />
                    </div>
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-sm font-medium",
                      getComplianceColor(brand.compliance_rate)
                    )}>
                      {brand.compliance_rate || 0}%
                    </span>
                  </div>
                </td>
                <td className="py-4 px-5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">{brand.total_billboards || 0}</span>
                    <span className="text-xs text-slate-500">
                      ({brand.authorized_count || 0} authorized)
                    </span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        
        {(!filteredBrands || filteredBrands.length === 0) && (
          <div className="py-12 text-center">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">No brands found</p>
          </div>
        )}
      </div>
    </div>
  );
}