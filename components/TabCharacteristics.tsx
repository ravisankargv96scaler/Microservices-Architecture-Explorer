import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, ShieldCheck, Box, Server } from 'lucide-react';
import { Card } from './ui/Card';

const characteristics = [
  {
    id: 'decentralized',
    title: 'Decentralized Data',
    icon: <Database className="w-6 h-6" />,
    description: "Each service manages its own database. No huge shared schemas.",
    visual: 'databases'
  },
  {
    id: 'independent',
    title: 'Independent Deployability',
    icon: <Server className="w-6 h-6" />,
    description: "Update Service A without touching Service B. Faster cycles.",
    visual: 'deploy'
  },
  {
    id: 'responsibility',
    title: 'Single Responsibility',
    icon: <Box className="w-6 h-6" />,
    description: "Do one thing and do it well. Small, focused codebases.",
    visual: 'focus'
  },
  {
    id: 'isolation',
    title: 'Fault Isolation',
    icon: <ShieldCheck className="w-6 h-6" />,
    description: "If one service fails, the whole system doesn't crash.",
    visual: 'shield'
  }
];

export const TabCharacteristics: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(characteristics[0].id);
  const selectedChar = characteristics.find(c => c.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">The Rules of Engagement</h2>
        <p className="text-slate-400">Defining traits that make an architecture "Microservices".</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 h-[500px]">
        {/* List of Cards */}
        <div className="space-y-4 md:col-span-1">
          {characteristics.map((char) => (
            <button
              key={char.id}
              onClick={() => setSelectedId(char.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center gap-4 ${
                selectedId === char.id
                  ? 'bg-sky-900/30 border-sky-500 ring-1 ring-sky-500'
                  : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-600'
              }`}
            >
              <div className={`p-2 rounded-lg ${selectedId === char.id ? 'bg-sky-500 text-white' : 'bg-slate-700 text-slate-300'}`}>
                {char.icon}
              </div>
              <div>
                <h4 className="font-semibold text-slate-100">{char.title}</h4>
              </div>
            </button>
          ))}
        </div>

        {/* Visual Simulation Area */}
        <div className="md:col-span-2">
          <Card className="h-full flex flex-col relative overflow-hidden">
             <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col"
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-sky-400 mb-2">{selectedChar?.title}</h3>
                  <p className="text-lg text-slate-300">{selectedChar?.description}</p>
                </div>
                
                <div className="flex-1 bg-slate-900/50 rounded-xl border border-slate-700/50 flex items-center justify-center p-8">
                  {selectedChar?.visual === 'databases' && <DecentralizedDataVisual />}
                  {selectedChar?.visual === 'deploy' && <IndependentDeployVisual />}
                  {selectedChar?.visual === 'focus' && <SingleResponsibilityVisual />}
                  {selectedChar?.visual === 'shield' && <FaultIsolationVisual />}
                </div>
              </motion.div>
             </AnimatePresence>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Sub-visuals for specific traits

const DecentralizedDataVisual = () => (
  <div className="flex gap-8 items-end">
    <div className="flex flex-col items-center gap-2">
      <div className="bg-orange-900/30 p-2 rounded border border-orange-500/50">
        <Database className="text-orange-500 w-8 h-8" />
      </div>
      <div className="h-8 w-1 bg-slate-600"></div>
      <div className="bg-slate-700 p-3 rounded text-sm font-mono border border-slate-500">Service A</div>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="bg-blue-900/30 p-2 rounded border border-blue-500/50">
        <Database className="text-blue-500 w-8 h-8" />
      </div>
      <div className="h-8 w-1 bg-slate-600"></div>
      <div className="bg-slate-700 p-3 rounded text-sm font-mono border border-slate-500">Service B</div>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="bg-green-900/30 p-2 rounded border border-green-500/50">
        <Database className="text-green-500 w-8 h-8" />
      </div>
      <div className="h-8 w-1 bg-slate-600"></div>
      <div className="bg-slate-700 p-3 rounded text-sm font-mono border border-slate-500">Service C</div>
    </div>
  </div>
);

const IndependentDeployVisual = () => (
  <div className="flex gap-4">
    {['v1.0', 'v2.1', 'v1.0'].map((ver, i) => (
      <div key={i} className="flex flex-col items-center gap-2">
        <motion.div 
          animate={i === 1 ? { y: [0, -10, 0], borderColor: ['#64748b', '#22c55e', '#64748b'] } : {}}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-slate-600 flex items-center justify-center text-slate-400 font-bold"
        >
          Svc {i+1}
        </motion.div>
        <span className={`text-xs font-mono ${i===1 ? 'text-green-400' : 'text-slate-500'}`}>{ver}</span>
      </div>
    ))}
  </div>
);

const SingleResponsibilityVisual = () => (
  <div className="grid grid-cols-2 gap-8">
     <div className="bg-slate-800 p-4 rounded border border-slate-600 w-32 text-center opacity-50">
        <h4 className="text-red-400 font-bold text-sm mb-2">Monolith</h4>
        <div className="text-[10px] text-slate-500 leading-tight">
          Logic<br/>Auth<br/>Pay<br/>Ship<br/>Inv<br/>UI
        </div>
     </div>
     <div className="flex flex-col gap-2">
        <div className="bg-slate-800 p-2 rounded border border-sky-500 text-center w-32">
          <h4 className="text-sky-400 font-bold text-sm">Auth Svc</h4>
          <span className="text-[10px] text-slate-400">Only handles Login</span>
        </div>
        <div className="bg-slate-800 p-2 rounded border border-sky-500 text-center w-32">
          <h4 className="text-sky-400 font-bold text-sm">Pay Svc</h4>
          <span className="text-[10px] text-slate-400">Only handles $$$</span>
        </div>
     </div>
  </div>
);

const FaultIsolationVisual = () => (
  <div className="flex gap-4 items-center">
    <div className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-green-500 flex items-center justify-center text-green-500">OK</div>
    <div className="w-8 h-1 bg-slate-600"></div>
    <div className="relative">
      <div className="w-20 h-20 bg-red-900/20 rounded-lg border-2 border-red-500 flex items-center justify-center text-red-500 animate-pulse">ERROR</div>
      <div className="absolute -top-6 left-0 text-[10px] text-red-400 whitespace-nowrap">Crashed!</div>
    </div>
    <div className="w-8 h-1 bg-slate-600 text-xs flex items-center justify-center relative">
       <div className="absolute -top-4 text-slate-500">No cascading</div>
    </div>
    <div className="w-20 h-20 bg-slate-800 rounded-lg border-2 border-green-500 flex items-center justify-center text-green-500">OK</div>
  </div>
);