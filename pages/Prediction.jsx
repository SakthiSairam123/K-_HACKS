import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { TrendingUp, Brain, Sparkles } from 'lucide-react';
import PredictionForm from '@/components/prediction/PredictionForm';
import PredictionResult from '@/components/prediction/PredictionResult';

export default function Prediction() {
  const [predictionResult, setPredictionResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async (formData) => {
    setIsLoading(true);
    setPredictionResult(null);

    const response = await base44.integrations.Core.InvokeLLM({
      prompt: `You are an AI compliance expert for billboard regulations. Analyze the following billboard installation parameters and determine if it would be compliant with standard regulations.

Billboard Parameters:
- Distance from road: ${formData.distance_from_road} meters
- Nearby landmark: ${formData.nearby_landmark}
- Distance from landmark: ${formData.landmark_distance} meters
- Content category: ${formData.content_category}
- Billboard width: ${formData.billboard_width} meters
- Billboard height: ${formData.billboard_height} meters

Standard Compliance Rules to Consider:
1. Minimum distance from road edge: 15 meters for safety
2. Maximum billboard size: 40 sq meters in residential, 100 sq meters in commercial
3. Distance from landmarks: Min 50m from schools/hospitals, 100m from heritage sites
4. Height restrictions: Max 15m height in most zones
5. Content restrictions: Political/adult content has stricter placement rules
6. Visibility considerations: Should not obstruct traffic signs or signals

Provide a detailed compliance assessment with:
1. Whether the billboard is compliant or not
2. A summary of the decision
3. Detailed explanation of the logic
4. List of any risk factors
5. Recommendations for the company

Be thorough and consider all safety and regulatory aspects.`,
      response_json_schema: {
        type: "object",
        properties: {
          is_compliant: { type: "boolean" },
          summary: { type: "string" },
          explanation: { type: "string" },
          risk_factors: { type: "array", items: { type: "string" } },
          recommendations: { type: "array", items: { type: "string" } },
          compliance_score: { type: "number" }
        }
      }
    });

    setPredictionResult(response);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Prediction</h1>
              <p className="text-white/80 text-sm">AI compliance analysis</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-6">
        {/* AI Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-5 text-white"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">AI-Powered Analysis</h3>
              <p className="text-white/80 text-sm">
                Our AI evaluates multiple compliance factors including safety regulations, 
                zoning laws, and environmental impact to predict billboard compliance.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Prediction Form */}
        <PredictionForm onPredict={handlePredict} isLoading={isLoading} />

        {/* Results */}
        <PredictionResult result={predictionResult} />

        {/* Tips Section */}
        {!predictionResult && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-slate-800">Tips for Compliance</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                Maintain safe distance from roads (minimum 15m recommended)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                Keep billboards away from schools, hospitals, and heritage sites
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                Adhere to size limits based on zone (residential vs commercial)
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                Ensure content is appropriate for the billboard's location
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 flex-shrink-0" />
                Check local regulations for specific height restrictions
              </li>
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}