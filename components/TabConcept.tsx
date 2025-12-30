import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Users, Database, CreditCard, ShoppingCart } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export const TabConcept: React.FC = () => {
  const [monolithState, setMonolithState] = useState<'idle' | 'deploying'>('idle');
  const [microState, setMicroState] = useState<'idle' | 'deploying'>('idle');

  const fixBug = () => {
    setMonolithState('deploying');
    setMicroState('deploying');
    
    // Reset microservices faster
    setTimeout(() => setMicroState('idle'), 1500);
    // Reset monolith slower
    setTimeout(() => setMonolithState('idle'), 4000);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">The Concept</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Understanding the fundamental difference between a monolithic "Swiss Army Knife" and a microservices "Toolbox".
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Monolith Side */}
        <Card title="Monolith (The Beast)">
          <div className="h-64 flex flex-col items-center justify-center relative bg-slate-900/50 rounded-lg p-4">
            <motion.div
              className={`relative bg-slate-700 p-8 rounded-2xl border-4 ${
                monolithState === 'deploying' ? 'border-red-500 bg-red-900/20' : 'border-slate-500'
              }`}
              animate={monolithState === 'deploying' ? { 
                x: [-5, 5, -5, 5, 0],
                transition: { repeat: Infinity, duration: 0.2 } 
              } : {}}
            >
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono font-bold text-slate-300">
                <div className="bg-slate-800 p-2 rounded">UI</div>
                <div className="bg-slate-800 p-2 rounded">Business</div>
                <div className="bg-slate-800 p-2 rounded">Data</div>
                <div className="bg-slate-800 p-2 rounded">Pay</div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full absolute border-2 border-slate-600 rounded-xl m-[-4px] opacity-50"></div>
              </div>
            </motion.div>
            
            <div className="mt-6 text-center h-8">
              {monolithState === 'deploying' ? (
                <span className="text-red-400 font-mono animate-pulse">
                  ⚠ RE-DEPLOYING EVERYTHING...<br/>DOWNTIME IMMINENT
                </span>
              ) : (
                <span className="text-slate-500 font-mono">Status: Stable</span>
              )}
            </div>
          </div>
        </Card>

        {/* Microservices Side */}
        <Card title="Microservices (The Toolbox)">
          <div className="h-64 flex flex-col items-center justify-center relative bg-slate-900/50 rounded-lg p-4">
            <div className="flex flex-wrap justify-center gap-4">
              <ServiceBlock icon={<Users size={20} />} label="Users" />
              
              <motion.div
                animate={microState === 'deploying' ? { 
                  scale: [1, 1.1, 1],
                  backgroundColor: ["#1e293b", "#ef4444", "#10b981", "#1e293b"]
                } : {}}
                transition={{ duration: 1.5 }}
                className="bg-slate-800 p-3 rounded-lg border-2 border-slate-600 flex flex-col items-center gap-2 w-24"
              >
                <CreditCard size={20} className="text-sky-400" />
                <span className="text-xs font-mono">Payment</span>
              </motion.div>

              <ServiceBlock icon={<ShoppingCart size={20} />} label="Inventory" />
              <ServiceBlock icon={<Settings size={20} />} label="Gateway" />
            </div>

            <div className="mt-6 text-center h-8">
               {microState === 'deploying' ? (
                <span className="text-emerald-400 font-mono">
                  ✓ Payments Deployed Independently.<br/>No downtime.
                </span>
              ) : (
                <span className="text-slate-500 font-mono">Status: Stable</span>
              )}
            </div>
          </div>
        </Card>
      </div>

      <div className="flex justify-center">
        <Button onClick={fixBug} disabled={monolithState === 'deploying'} className="text-lg px-8 py-4">
          🛠 Simulate "Fix Bug in Payments"
        </Button>
      </div>
    </div>
  );
};

const ServiceBlock = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <div className="bg-slate-800 p-3 rounded-lg border-2 border-slate-600 flex flex-col items-center gap-2 w-24">
    <div className="text-sky-400">{icon}</div>
    <span className="text-xs font-mono">{label}</span>
  </div>
);