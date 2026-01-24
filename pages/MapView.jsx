import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Map, Navigation, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BillboardMap from '@/components/map/BillboardMap';
import MapStats from '@/components/map/MapStats';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function MapView() {
  const [center, setCenter] = useState(null);
  const [selectedBillboard, setSelectedBillboard] = useState(null);
  const [isLocating, setIsLocating] = useState(false);

  const { data: billboards, isLoading } = useQuery({
    queryKey: ['billboards'],
    queryFn: async () => {
      const reports = await base44.entities.BillboardReport.list('-created_date', 100);
      if (reports.length === 0) {
        // Return sample data for Chennai with 25 billboard locations
        return [
          { id: '1', location_lat: 13.0827, location_lng: 80.2707, compliance_status: 'authorized', brand_name: 'Coca-Cola', risk_level: 'low' },
          { id: '2', location_lat: 13.0878, location_lng: 80.2785, compliance_status: 'unauthorized', brand_name: 'Local Shop', risk_level: 'high' },
          { id: '3', location_lat: 13.0569, location_lng: 80.2425, compliance_status: 'pending', brand_name: 'Samsung', risk_level: 'medium' },
          { id: '4', location_lat: 13.0475, location_lng: 80.2165, compliance_status: 'authorized', brand_name: 'Nike', risk_level: 'low' },
          { id: '5', location_lat: 13.0670, location_lng: 80.2378, compliance_status: 'unauthorized', brand_name: 'Unknown', risk_level: 'high' },
          { id: '6', location_lat: 13.0732, location_lng: 80.2509, compliance_status: 'authorized', brand_name: 'Apple', risk_level: 'low' },
          { id: '7', location_lat: 13.0445, location_lng: 80.2289, compliance_status: 'pending', brand_name: 'Adidas', risk_level: 'medium' },
          { id: '8', location_lat: 13.0612, location_lng: 80.2598, compliance_status: 'authorized', brand_name: 'Pepsi', risk_level: 'low' },
          { id: '9', location_lat: 13.0913, location_lng: 80.2823, compliance_status: 'unauthorized', brand_name: 'Local Store', risk_level: 'high' },
          { id: '10', location_lat: 13.0358, location_lng: 80.2156, compliance_status: 'authorized', brand_name: 'HP', risk_level: 'low' },
          { id: '11', location_lat: 13.0798, location_lng: 80.2712, compliance_status: 'pending', brand_name: 'Dell', risk_level: 'medium' },
          { id: '12', location_lat: 13.0521, location_lng: 80.2345, compliance_status: 'authorized', brand_name: 'Sony', risk_level: 'low' },
          { id: '13', location_lat: 13.0689, location_lng: 80.2456, compliance_status: 'unauthorized', brand_name: 'Unknown Brand', risk_level: 'high' },
          { id: '14', location_lat: 13.0412, location_lng: 80.2201, compliance_status: 'authorized', brand_name: 'LG', risk_level: 'low' },
          { id: '15', location_lat: 13.0845, location_lng: 80.2765, compliance_status: 'pending', brand_name: 'Reebok', risk_level: 'medium' },
          { id: '16', location_lat: 13.0543, location_lng: 80.2398, compliance_status: 'authorized', brand_name: 'Toyota', risk_level: 'low' },
          { id: '17', location_lat: 13.0765, location_lng: 80.2634, compliance_status: 'unauthorized', brand_name: 'Local Ad', risk_level: 'high' },
          { id: '18', location_lat: 13.0489, location_lng: 80.2278, compliance_status: 'authorized', brand_name: 'Honda', risk_level: 'low' },
          { id: '19', location_lat: 13.0634, location_lng: 80.2512, compliance_status: 'pending', brand_name: 'Puma', risk_level: 'medium' },
          { id: '20', location_lat: 13.0891, location_lng: 80.2801, compliance_status: 'authorized', brand_name: 'Microsoft', risk_level: 'low' },
          { id: '21', location_lat: 13.0387, location_lng: 80.2189, compliance_status: 'unauthorized', brand_name: 'Unknown', risk_level: 'high' },
          { id: '22', location_lat: 13.0756, location_lng: 80.2678, compliance_status: 'authorized', brand_name: 'Intel', risk_level: 'low' },
          { id: '23', location_lat: 13.0598, location_lng: 80.2434, compliance_status: 'pending', brand_name: 'BMW', risk_level: 'medium' },
          { id: '24', location_lat: 13.0423, location_lng: 80.2245, compliance_status: 'authorized', brand_name: 'Audi', risk_level: 'low' },
          { id: '25', location_lat: 13.0712, location_lng: 80.2589, compliance_status: 'unauthorized', brand_name: 'Local Business', risk_level: 'high' },
        ];
      }
      return reports;
    }
  });

  const stats = {
    authorized: billboards?.filter(b => b.compliance_status === 'authorized').length || 0,
    unauthorized: billboards?.filter(b => b.compliance_status === 'unauthorized').length || 0,
    total: billboards?.length || 0
  };

  const getCurrentLocation = () => {
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCenter([position.coords.latitude, position.coords.longitude]);
        setIsLocating(false);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const statusConfig = {
    authorized: { label: 'Authorized', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    unauthorized: { label: 'Unauthorized', color: 'bg-red-100 text-red-700 border-red-200' },
    pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700 border-amber-200' }
  };

  const riskConfig = {
    low: { label: 'Low Risk', color: 'bg-emerald-100 text-emerald-700' },
    medium: { label: 'Medium Risk', color: 'bg-amber-100 text-amber-700' },
    high: { label: 'High Risk', color: 'bg-red-100 text-red-700' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 pt-12 pb-8 px-5">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                <Map className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Map View</h1>
                <p className="text-white/80 text-sm">Billboard locations</p>
              </div>
            </div>
            <Button
              onClick={getCurrentLocation}
              disabled={isLocating}
              variant="secondary"
              size="sm"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              {isLocating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Navigation className="w-4 h-4" />
              )}
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="max-w-lg mx-auto px-5 py-6 space-y-4">
        {/* Stats */}
        <MapStats 
          authorized={stats.authorized}
          unauthorized={stats.unauthorized}
          total={stats.total}
        />

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="h-[400px] rounded-2xl overflow-hidden shadow-lg"
        >
          {isLoading ? (
            <div className="h-full bg-slate-100 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
            </div>
          ) : (
            <BillboardMap
              billboards={billboards}
              center={center}
              onMarkerClick={setSelectedBillboard}
            />
          )}
        </motion.div>

        {/* Legend */}
        <div className="bg-white rounded-xl p-4 shadow-lg shadow-slate-200/50 border border-slate-100">
          <h4 className="text-sm font-medium text-slate-700 mb-3">Map Legend</h4>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-600">Authorized</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs text-slate-600">Unauthorized</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs text-slate-600">Pending</span>
            </div>
          </div>
        </div>
      </div>

      {/* Billboard Details Sheet */}
      <Sheet open={!!selectedBillboard} onOpenChange={() => setSelectedBillboard(null)}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader className="pb-4">
            <SheetTitle className="text-left">Billboard Details</SheetTitle>
          </SheetHeader>
          
          {selectedBillboard && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge className={cn("border", statusConfig[selectedBillboard.compliance_status]?.color)}>
                  {statusConfig[selectedBillboard.compliance_status]?.label}
                </Badge>
                {selectedBillboard.risk_level && (
                  <Badge className={riskConfig[selectedBillboard.risk_level]?.color}>
                    {riskConfig[selectedBillboard.risk_level]?.label}
                  </Badge>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-500">Brand</p>
                  <p className="font-medium">{selectedBillboard.brand_name || 'Unknown'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">ID</p>
                  <p className="font-mono text-sm">{selectedBillboard.id?.slice(-8)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Latitude</p>
                  <p className="font-mono text-sm">{selectedBillboard.location_lat?.toFixed(4)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Longitude</p>
                  <p className="font-mono text-sm">{selectedBillboard.location_lng?.toFixed(4)}</p>
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}