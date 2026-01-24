import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export default function LocationInput({ onLocationChange, location, distance, onDistanceChange }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState(null);
  const [loadingAddress, setLoadingAddress] = useState(false);

  const getCurrentLocation = () => {
    setLoading(true);
    setError(null);
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        onLocationChange(coords);
        setLoading(false);

        // Fetch detailed address
        setLoadingAddress(true);
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lng}&zoom=18&addressdetails=1`
          );
          const data = await response.json();

          // Format detailed address
          const address = data.address || {};
          const parts = [
            address.house_number,
            address.road || address.street,
            address.neighbourhood || address.suburb,
            address.city || address.town || address.village,
            address.state_district,
            address.state,
            address.postcode,
            address.country
          ].filter(Boolean);

          setAddress(parts.join(', ') || data.display_name);
        } catch (err) {
          console.error('Failed to fetch address:', err);
          setAddress('Unable to fetch address');
        }
        setLoadingAddress(false);
      },
      (err) => {
        setError('Unable to retrieve your location. Please enable location services.');
        setLoading(false);
      },
      { 
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/50 border border-slate-100"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2.5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-800">Location</h3>
          <p className="text-xs text-slate-500">Get your current position</p>
        </div>
      </div>

      <Button
        onClick={getCurrentLocation}
        disabled={loading}
        className={cn(
          "w-full h-12 rounded-xl font-medium transition-all duration-300",
          "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600",
          "shadow-lg shadow-emerald-500/25"
        )}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Fetching Location...
          </>
        ) : (
          <>
            <Navigation className="w-4 h-4 mr-2" />
            Get Current Location
          </>
        )}
      </Button>

      {error && (
        <p className="text-sm text-red-500 mt-3 text-center">{error}</p>
      )}

      {location && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 p-4 bg-slate-50 rounded-xl space-y-2"
        >
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">Latitude</span>
            <span className="font-mono text-sm font-medium text-slate-800">
              {location.lat.toFixed(6)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">Longitude</span>
            <span className="font-mono text-sm font-medium text-slate-800">
              {location.lng.toFixed(6)}
            </span>
          </div>
          {loadingAddress && (
            <div className="pt-2 border-t border-slate-200">
              <span className="text-sm text-slate-500">Loading address...</span>
            </div>
          )}
          {address && (
            <div className="pt-2 border-t border-slate-200">
              <span className="text-xs text-slate-500 block mb-1">Address</span>
              <span className="text-sm font-medium text-slate-800 block">
                {address}
              </span>
            </div>
          )}
        </motion.div>
      )}

      <div className="mt-4">
        <Label className="text-sm text-slate-600 mb-2 block">
          Distance from billboard (meters)
        </Label>
        <Input
          type="number"
          placeholder="Enter distance in meters"
          value={distance || ''}
          onChange={(e) => onDistanceChange(e.target.value)}
          className="h-12 rounded-xl border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
        />
      </div>
    </motion.div>
  );
}