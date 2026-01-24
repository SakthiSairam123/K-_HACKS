import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Ruler, Box, AlertTriangle, Shield, 
  Gauge, Droplets, RotateCw, Eye, ListChecks 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function AnalysisResults({ results }) {
  if (!results) return null;

  const riskColors = {
    low: 'from-emerald-400 to-green-500',
    medium: 'from-amber-400 to-orange-500',
    high: 'from-red-400 to-rose-600'
  };

  const riskBgColors = {
    low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    medium: 'bg-amber-50 text-amber-700 border-amber-200',
    high: 'bg-red-50 text-red-700 border-red-200'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-4"
    >
      {/* Extracted Text */}
      <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Extracted Text (OCR)</h3>
            <p className="text-xs text-slate-500">Text detected on billboard</p>
          </div>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl">
          <p className="text-sm text-slate-700 leading-relaxed">
            {results.extracted_text || 'No text detected'}
          </p>
        </div>
      </div>

      {/* Dimensions & Bounding Box */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <Ruler className="w-4 h-4 text-indigo-500" />
            <h4 className="font-medium text-slate-700 text-sm">Dimensions</h4>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-slate-500">Width</span>
              <span className="text-sm font-medium">{results.dimensions?.width || 0}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-slate-500">Height</span>
              <span className="text-sm font-medium">{results.dimensions?.height || 0}m</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
          <div className="flex items-center gap-2 mb-3">
            <Box className="w-4 h-4 text-purple-500" />
            <h4 className="font-medium text-slate-700 text-sm">Bounding Box</h4>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Top</span>
              <span className="font-medium">{results.bounding_box?.top || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Bottom</span>
              <span className="font-medium">{results.bounding_box?.bottom || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Left</span>
              <span className="font-medium">{results.bounding_box?.left || 0}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Right</span>
              <span className="font-medium">{results.bounding_box?.right || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Assessment Panel */}
      <div className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-2.5 bg-gradient-to-br rounded-xl",
              riskColors[results.risk_level]
            )}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Risk Assessment</h3>
              <p className="text-xs text-slate-500">Hoarding safety analysis</p>
            </div>
          </div>
          <Badge className={cn("px-3 py-1 rounded-full border", riskBgColors[results.risk_level])}>
            {results.risk_level?.toUpperCase()} RISK
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-4 h-4 text-slate-500" />
              <span className="text-xs text-slate-500">Risk Score</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{results.risk_score || 0}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-4 h-4 text-slate-500" />
              <span className="text-xs text-slate-500">OCR Confidence</span>
            </div>
            <p className="text-2xl font-bold text-slate-800">{results.ocr_confidence || 0}%</p>
          </div>
        </div>

        {/* Percentage Indicators */}
        <div className="space-y-4 mb-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                Damage
              </span>
              <span className="text-sm font-medium">{results.damage_percent || 0}%</span>
            </div>
            <Progress value={results.damage_percent || 0} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600 flex items-center gap-2">
                <Droplets className="w-3.5 h-3.5 text-orange-500" />
                Rust
              </span>
              <span className="text-sm font-medium">{results.rust_percent || 0}%</span>
            </div>
            <Progress value={results.rust_percent || 0} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600 flex items-center gap-2">
                <RotateCw className="w-3.5 h-3.5 text-red-500" />
                Tilt
              </span>
              <span className="text-sm font-medium">{results.tilt_percent || 0}%</span>
            </div>
            <Progress value={results.tilt_percent || 0} className="h-2" />
          </div>
        </div>

        {/* Risk Factors */}
        {results.risk_factors?.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <ListChecks className="w-4 h-4 text-slate-500" />
              <h4 className="font-medium text-sm text-slate-700">Identified Risk Factors</h4>
            </div>
            <ul className="space-y-2">
              {results.risk_factors.map((factor, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                  {factor}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}