import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Scan, RefreshCw, Search, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LocationInput from '@/components/detection/LocationInput';
import MediaCapture from '@/components/detection/MediaCapture';
import AnalysisResults from '@/components/detection/AnalysisResults';
import StatusAlert from '@/components/detection/StatusAlert';
import { cn } from '@/lib/utils';

export default function Detection() {
  const [location, setLocation] = useState(null);
  const [distance, setDistance] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const [capturedVideo, setCapturedVideo] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [status, setStatus] = useState({ type: null, message: null });

  const handleImageCapture = async (file) => {
    setCapturedImage(file);
    setAnalysisResults(null);
    setStatus({ type: null, message: null });
    
    // Upload the image
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setUploadedImageUrl(file_url);
  };

  const handleVideoCapture = (file) => {
    setCapturedVideo(file);
  };

  const clearImage = () => {
    setCapturedImage(null);
    setUploadedImageUrl(null);
    setAnalysisResults(null);
    setStatus({ type: null, message: null });
  };

  const clearVideo = () => {
    setCapturedVideo(null);
  };

  const analyzeImage = async () => {
    if (!uploadedImageUrl) {
      setStatus({ type: 'warning', message: 'Please upload an image first' });
      return;
    }

    setIsAnalyzing(true);
    setStatus({ type: 'info', message: 'Analyzing billboard image...' });

    const response = await base44.integrations.Core.InvokeLLM({
      prompt: `Analyze this billboard/hoarding image and provide a detailed assessment. Extract any visible text using OCR, estimate the billboard dimensions, and assess the physical condition for safety risks.

Provide your analysis in the following JSON structure:
- extracted_text: The text visible on the billboard
- dimensions: { width: estimated width in meters, height: estimated height in meters }
- bounding_box: { top: pixel value, bottom: pixel value, left: pixel value, right: pixel value }
- risk_level: "low", "medium", or "high" based on physical condition
- risk_score: A number from 0-100 indicating overall risk
- damage_percent: Percentage of visible damage (0-100)
- rust_percent: Percentage of visible rust/corrosion (0-100)
- tilt_percent: Degree of tilt/misalignment (0-100)
- ocr_confidence: Confidence level of text extraction (0-100)
- risk_factors: Array of identified risk factors as strings
- brand_name: The brand/company name if visible

Be thorough and realistic in your assessment.`,
      file_urls: [uploadedImageUrl],
      response_json_schema: {
        type: "object",
        properties: {
          extracted_text: { type: "string" },
          dimensions: {
            type: "object",
            properties: {
              width: { type: "number" },
              height: { type: "number" }
            }
          },
          bounding_box: {
            type: "object",
            properties: {
              top: { type: "number" },
              bottom: { type: "number" },
              left: { type: "number" },
              right: { type: "number" }
            }
          },
          risk_level: { type: "string" },
          risk_score: { type: "number" },
          damage_percent: { type: "number" },
          rust_percent: { type: "number" },
          tilt_percent: { type: "number" },
          ocr_confidence: { type: "number" },
          risk_factors: { type: "array", items: { type: "string" } },
          brand_name: { type: "string" }
        }
      }
    });

    setAnalysisResults(response);
    setIsAnalyzing(false);

    const riskLevel = response.risk_level;
    if (riskLevel === 'high') {
      setStatus({ type: 'error', message: 'High risk detected! Immediate attention required.' });
    } else if (riskLevel === 'medium') {
      setStatus({ type: 'warning', message: 'Medium risk level. Regular monitoring recommended.' });
    } else {
      setStatus({ type: 'success', message: 'Analysis complete. Billboard appears to be in good condition.' });
    }
  };

  const analyzeHoarding = async () => {
    if (!uploadedImageUrl) {
      setStatus({ type: 'warning', message: 'Please upload an image first' });
      return;
    }

    setIsAnalyzing(true);
    setStatus({ type: 'info', message: 'Performing hoarding safety assessment...' });

    const response = await base44.integrations.Core.InvokeLLM({
      prompt: `Perform a comprehensive hoarding/billboard safety assessment on this image. Focus on structural integrity, potential hazards, and compliance with safety standards.

Analyze the following aspects:
1. Structural condition (rust, damage, wear)
2. Installation quality (tilt, secure mounting)
3. Visibility and obstruction concerns
4. Weather resistance indicators
5. Electrical safety (if any lighting visible)

Provide your assessment in JSON format with:
- extracted_text: Any visible text
- dimensions: { width, height } in meters
- bounding_box: { top, bottom, left, right } pixel coordinates
- risk_level: "low", "medium", or "high"
- risk_score: 0-100
- damage_percent: 0-100
- rust_percent: 0-100
- tilt_percent: 0-100
- ocr_confidence: 0-100
- risk_factors: Array of specific safety concerns identified
- brand_name: Company/brand if visible`,
      file_urls: [uploadedImageUrl],
      response_json_schema: {
        type: "object",
        properties: {
          extracted_text: { type: "string" },
          dimensions: {
            type: "object",
            properties: {
              width: { type: "number" },
              height: { type: "number" }
            }
          },
          bounding_box: {
            type: "object",
            properties: {
              top: { type: "number" },
              bottom: { type: "number" },
              left: { type: "number" },
              right: { type: "number" }
            }
          },
          risk_level: { type: "string" },
          risk_score: { type: "number" },
          damage_percent: { type: "number" },
          rust_percent: { type: "number" },
          tilt_percent: { type: "number" },
          ocr_confidence: { type: "number" },
          risk_factors: { type: "array", items: { type: "string" } },
          brand_name: { type: "string" }
        }
      }
    });

    setAnalysisResults(response);
    setIsAnalyzing(false);

    const riskLevel = response.risk_level;
    if (riskLevel === 'high') {
      setStatus({ type: 'error', message: 'High risk hoarding! Safety inspection recommended.' });
    } else if (riskLevel === 'medium') {
      setStatus({ type: 'warning', message: 'Moderate safety concerns detected.' });
    } else {
      setStatus({ type: 'success', message: 'Hoarding assessment complete. Structure appears safe.' });
    }
  };

  const saveReport = async () => {
    if (!analysisResults || !location) {
      setStatus({ type: 'warning', message: 'Complete analysis and location required to save' });
      return;
    }

    await base44.entities.BillboardReport.create({
      location_lat: location.lat,
      location_lng: location.lng,
      distance_from_user: parseFloat(distance) || 0,
      image_url: uploadedImageUrl,
      extracted_text: analysisResults.extracted_text,
      dimensions: analysisResults.dimensions,
      bounding_box: analysisResults.bounding_box,
      risk_level: analysisResults.risk_level,
      risk_score: analysisResults.risk_score,
      damage_percent: analysisResults.damage_percent,
      rust_percent: analysisResults.rust_percent,
      tilt_percent: analysisResults.tilt_percent,
      ocr_confidence: analysisResults.ocr_confidence,
      risk_factors: analysisResults.risk_factors,
      brand_name: analysisResults.brand_name,
      compliance_status: analysisResults.risk_level === 'high' ? 'unauthorized' : 'authorized',
      status: 'active',
      points_awarded: 25
    });

    setStatus({ type: 'success', message: 'Report saved successfully! +25 points awarded.' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
              <Scan className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Detection</h1>
              <p className="text-white/80 text-sm">AI-powered billboard analysis</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-4">
        {/* Status Alert */}
        {status.type && (
          <StatusAlert 
            status={status.type} 
            message={status.message}
            onClose={() => setStatus({ type: null, message: null })}
          />
        )}

        {/* Location Input */}
        <LocationInput
          location={location}
          onLocationChange={setLocation}
          distance={distance}
          onDistanceChange={setDistance}
        />

        {/* Media Capture */}
        <MediaCapture
          capturedImage={capturedImage}
          capturedVideo={capturedVideo}
          onImageCapture={handleImageCapture}
          onVideoCapture={handleVideoCapture}
          onClearImage={clearImage}
          onClearVideo={clearVideo}
        />

        {/* Action Buttons */}
        {capturedImage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-3 gap-3"
          >
            <Button
              variant="outline"
              onClick={clearImage}
              className="h-12 rounded-xl"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Replace
            </Button>
            <Button
              onClick={analyzeImage}
              disabled={isAnalyzing}
              className={cn(
                "h-12 rounded-xl",
                "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
              )}
            >
              <Search className="w-4 h-4 mr-2" />
              Detect
            </Button>
            <Button
              onClick={analyzeHoarding}
              disabled={isAnalyzing}
              className={cn(
                "h-12 rounded-xl",
                "bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700"
              )}
            >
              <Building className="w-4 h-4 mr-2" />
              Hoarding
            </Button>
          </motion.div>
        )}

        {/* Analysis Results */}
        <AnalysisResults results={analysisResults} />

        {/* Save Report Button */}
        {analysisResults && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={saveReport}
              className={cn(
                "w-full h-14 rounded-xl font-semibold text-base",
                "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700",
                "shadow-lg shadow-emerald-500/25"
              )}
            >
              Save Report & Earn Points
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}