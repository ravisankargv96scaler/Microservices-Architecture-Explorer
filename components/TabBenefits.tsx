import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, ShoppingCart, Users, AlertTriangle } from 'lucide-react';
import { Card } from './ui/Card';

export const TabBenefits: React.FC = () => {
  const [traffic, setTraffic] = useState(1); // 1 to 5

  const calculateInstances = (base: number) => {
    return Math.max(1, Math.floor(base * traffic));
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Benefits: Targeted Scalability</h2>
        <p className="text-slate-400">Scale only what needs scaling. Don't clone the whole elephant.</p>
      </div>

      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
        <label className="block text-sm font-medium text-slate-300 mb-4">
          Holiday Traffic Spike on Payments: <span className="text-sky-400 font-bold">{traffic}x Load</span>
        </label>
        <input 
          type="range" 
          min="1" 
          max="5" 
          step="0.5"
          value={traffic} 
          onChange={(e) => setTraffic(parseFloat(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
          <span>Normal Day</span>
          <span>Black Friday</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Monolith */}
        <Card title="Scaling a Monolith" className="overflow-hidden">
          <div className="h-64 flex flex-col items-center justify-end pb-8 relative">
             <motion.div
               animate={{ 
                 scale: 1 + (traffic - 1) * 0.5,
                 backgroundColor: traffic > 2.5 ? '#7f1d1d' : '#334155'
               }}
               className="w-32 h-32 bg-slate-700 rounded-2xl flex items-center justify-center border-4 border-slate-500 relative z-10"
             >
                <div className="text-center">
                   <span className="font-bold text-slate-200">The Monolith</span>
                   {traffic > 2.5 && (
                     <div className="flex items-center gap-1 text-red-300 text-xs mt-1 justify-center animate-pulse">
                       <AlertTriangle size={12} />
                       <span>Inefficient</span>
                     </div>
                   )}
                </div>
             </motion.div>
             <p className="mt-8 text-sm text-slate-400 text-center">
               To handle more payments, we must clone the ENTIRE application, wasting CPU/RAM on unused parts.
             </p>
          </div>
        </Card>

        {/* Microservices */}
        <Card title="Scaling Microservices">
          <div className="h-64 flex flex-col justify-between py-2">
            
            {/* Row 1: Users (Static) */}
            <div className="flex items-center gap-4">
              <div className="w-24 text-right text-xs text-slate-400 font-mono">User Svc</div>
              <div className="w-12 h-12 bg-slate-800 rounded border border-slate-600 flex items-center justify-center">
                <Users size={20} className="text-slate-400" />
              </div>
            </div>

            {/* Row 2: Payments (Scaling) */}
            <div className="flex items-center gap-4">
              <div className="w-24 text-right text-xs text-sky-400 font-bold font-mono">Payment Svc</div>
              <div className="flex gap-2 flex-wrap max-w-xs">
                {Array.from({ length: Math.ceil(traffic) }).map((_, i) => (
                   <motion.div 
                     key={i}
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     className="w-12 h-12 bg-sky-900/30 rounded border border-sky-500 flex items-center justify-center"
                   >
                     <CreditCard size={20} className="text-sky-400" />
                   </motion.div>
                ))}
              </div>
            </div>

            {/* Row 3: Inventory (Static) */}
            <div className="flex items-center gap-4">
              <div className="w-24 text-right text-xs text-slate-400 font-mono">Inventory Svc</div>
              <div className="w-12 h-12 bg-slate-800 rounded border border-slate-600 flex items-center justify-center">
                <ShoppingCart size={20} className="text-slate-400" />
              </div>
            </div>

          </div>
          <p className="mt-4 text-sm text-slate-400 text-center">
             We only multiply the Payment service instances. Efficient resource usage.
           </p>
        </Card>

      </div>
    </div>
  );
};