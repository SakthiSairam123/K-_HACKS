import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Video, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function MediaCapture({ 
  onImageCapture, 
  onVideoCapture, 
  capturedImage, 
  capturedVideo,
  onClearImage,
  onClearVideo 
}) {
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const videoCameraRef = useRef(null);

  const handleFileUpload = (e, type) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'image') {
        onImageCapture(file);
      } else {
        onVideoCapture(file);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100"
    >
      <Tabs defaultValue="image" className="w-full">
        <TabsList className="w-full grid grid-cols-2 bg-slate-100 rounded-xl p-1 mb-4">
          <TabsTrigger 
            value="image" 
            className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <ImageIcon className="w-4 h-4 mr-2" />
            Image
          </TabsTrigger>
          <TabsTrigger 
            value="video"
            className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <Video className="w-4 h-4 mr-2" />
            Video
          </TabsTrigger>
        </TabsList>

        <TabsContent value="image" className="mt-0">
          {capturedImage ? (
            <div className="relative">
              <img 
                src={typeof capturedImage === 'string' ? capturedImage : URL.createObjectURL(capturedImage)} 
                alt="Captured" 
                className="w-full h-64 object-cover rounded-xl"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 rounded-full"
                onClick={onClearImage}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-slate-100 rounded-full">
                  <ImageIcon className="w-8 h-8 text-slate-400" />
                </div>
                <div>
                  <p className="font-medium text-slate-700">Capture or Upload Image</p>
                  <p className="text-sm text-slate-500 mt-1">PNG, JPG up to 10MB</p>
                </div>
                <div className="flex gap-3 flex-wrap justify-center">
                  <Button
                    variant="outline"
                    onClick={() => cameraInputRef.current?.click()}
                    className="rounded-xl"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Camera
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => imageInputRef.current?.click()}
                    className="rounded-xl"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Browse
                  </Button>
                </div>
              </div>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'image')}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'image')}
              />
            </div>
          )}
        </TabsContent>

        <TabsContent value="video" className="mt-0">
          {capturedVideo ? (
            <div className="relative">
              <video 
                src={typeof capturedVideo === 'string' ? capturedVideo : URL.createObjectURL(capturedVideo)} 
                className="w-full h-64 object-cover rounded-xl"
                controls
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 rounded-full"
                onClick={onClearVideo}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-slate-100 rounded-full">
                  <Video className="w-8 h-8 text-slate-400" />
                </div>
                <div>
                  <p className="font-medium text-slate-700">Capture or Upload Video</p>
                  <p className="text-sm text-slate-500 mt-1">MP4, MOV up to 50MB</p>
                </div>
                <div className="flex gap-3 flex-wrap justify-center">
                  <Button
                    variant="outline"
                    onClick={() => videoCameraRef.current?.click()}
                    className="rounded-xl"
                  >
                    <Camera className="w-4 h-4 mr-2" />
                    Record
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => videoInputRef.current?.click()}
                    className="rounded-xl"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Browse
                  </Button>
                </div>
              </div>
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'video')}
              />
              <input
                ref={videoCameraRef}
                type="file"
                accept="video/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleFileUpload(e, 'video')}
              />
            </div>
          )}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}