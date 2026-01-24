import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Home, 
  Scan, 
  Map, 
  Building2, 
  Activity, 
  Gamepad2, 
  TrendingUp 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Home', icon: Home, page: 'Home' },
  { name: 'Detect', icon: Scan, page: 'Detection' },
  { name: 'Map', icon: Map, page: 'MapView' },
  { name: 'Brand', icon: Building2, page: 'Brand' },
  { name: 'Monitor', icon: Activity, page: 'Monitoring' },
  { name: 'Game', icon: Gamepad2, page: 'Game' },
  { name: 'Predict', icon: TrendingUp, page: 'Prediction' },
];

export default function BottomNav() {
  const location = useLocation();
  
  const isActive = (page) => {
    const path = location.pathname.toLowerCase();
    return path.includes(page.toLowerCase()) || 
           (page === 'Home' && (path === '/' || path === '/home'));
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-slate-200/50 safe-area-bottom">
      <div className="max-w-lg mx-auto px-2">
        <div className="flex items-center justify-between py-2">
          {navItems.map((item) => {
            const active = isActive(item.page);
            return (
              <Link
                key={item.name}
                to={createPageUrl(item.page)}
                className="relative flex flex-col items-center justify-center flex-1 py-1"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    "flex flex-col items-center justify-center p-1.5 rounded-xl transition-all duration-300",
                    active && "bg-gradient-to-br from-indigo-500 to-purple-600"
                  )}
                >
                  <item.icon 
                    className={cn(
                      "h-5 w-5 transition-colors duration-300",
                      active ? "text-white" : "text-slate-400"
                    )} 
                  />
                </motion.div>
                <span 
                  className={cn(
                    "text-[10px] mt-1 font-medium transition-colors duration-300",
                    active ? "text-indigo-600" : "text-slate-400"
                  )}
                >
                  {item.name}
                </span>
                {active && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 w-1 h-1 bg-indigo-600 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}