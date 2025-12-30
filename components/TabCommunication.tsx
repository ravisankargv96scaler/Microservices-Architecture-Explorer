import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Mail, Server } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export const TabCommunication: React.FC = () => {
  const [mode, setMode] = useState<'sync' | 'async'>('sync');
  const [animating, setAnimating] = useState(false);
  const [step, setStep] = useState(0);

  const runSimulation = () => {
    if (animating) return;
    setAnimating(true);
    setStep(0);

    if (mode === 'sync') {
      // Sync Flow: Send -> Wait -> Return
      setStep(1); // Sending
      setTimeout(() => setStep(2), 1000); // Processing/Waiting
      setTimeout(() => setStep(3), 2500); // Returning
      setTimeout(() => {
        setStep(0);
        setAnimating(false);
      }, 3500);
    } else {
      // Async Flow: Publish -> Queue -> Process Later
      setStep(1); // Publish to Queue
      setTimeout(() => setStep(2), 800); // A is free immediately
      setTimeout(() => setStep(3), 2000); // Queue sends to B
      setTimeout(() => {
        setStep(0);
        setAnimating(false);
      }, 3500);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Communication Patterns</h2>
        <p className="text-slate-400">How do services talk to each other? Blocking vs. Non-blocking.</p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <Button 
          variant={mode === 'sync' ? 'primary' : 'outline'} 
          onClick={() => { setMode('sync'); setStep(0); setAnimating(false); }}
        >
          Synchronous (REST)
        </Button>
        <Button 
          variant={mode === 'async' ? 'primary' : 'outline'} 
          onClick={() => { setMode('async'); setStep(0); setAnimating(false); }}
        >
          Asynchronous (Messaging)
        </Button>
      </div>

      <Card className="h-96 relative flex items-center justify-center bg-slate-900/50">
        
        {/* Service A */}
        <div className="absolute left-10 md:left-24 flex flex-col items-center z-10">
           <div className={`w-24 h-24 rounded-xl border-4 flex flex-col items-center justify-center bg-slate-800 transition-colors duration-300 ${
             mode === 'sync' && step === 2 ? 'border-yellow-500' : 'border-sky-500'
           }`}>
             <Server className="text-slate-200 mb-2" />
             <span className="font-bold text-slate-200">Service A</span>
             {mode === 'sync' && step === 2 && (
               <motion.div 
                 animate={{ rotate: 360 }} 
                 transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                 className="absolute -top-2 -right-2 bg-yellow-500 rounded-full p-1"
                >
                  <Clock size={16} className="text-black" />
                </motion.div>
             )}
           </div>
           <span className="mt-2 text-sm text-slate-400 font-mono">
             {mode === 'sync' && step === 2 ? "Blocked (Waiting)" : "Active"}
           </span>
        </div>

        {/* Middle Component: Nothing for Sync, Queue for Async */}
        <div className="z-10 w-32 flex justify-center">
          {mode === 'async' && (
             <div className="flex flex-col items-center">
               <div className="w-20 h-20 bg-slate-800 border-2 border-indigo-500 rounded flex items-center justify-center">
                 <Mail className="text-indigo-400 w-8 h-8" />
               </div>
               <span className="mt-2 text-sm text-indigo-400 font-mono">Message Queue</span>
             </div>
          )}
        </div>

        {/* Service B */}
        <div className="absolute right-10 md:right-24 flex flex-col items-center z-10">
           <div className={`w-24 h-24 rounded-xl border-4 border-emerald-500 flex flex-col items-center justify-center bg-slate-800`}>
             <Server className="text-slate-200 mb-2" />
             <span className="font-bold text-slate-200">Service B</span>
           </div>
           <span className="mt-2 text-sm text-slate-400 font-mono">
             {step >= 2 && step < 4 ? "Processing..." : "Idle"}
           </span>
        </div>

        {/* Animations Arrows */}
        {animating && (
          <div className="absolute inset-0 pointer-events-none">
            {mode === 'sync' && (
              <>
                 {step === 1 && (
                   <motion.div 
                     initial={{ left: '20%', opacity: 1 }} 
                     animate={{ left: '70%' }} 
                     transition={{ duration: 0.8 }}
                     className="absolute top-1/2 transform -translate-y-1/2 text-sky-400"
                   >
                     <ArrowRight size={48} />
                     <span className="absolute -top-6 whitespace-nowrap text-xs bg-slate-900 px-1">Request</span>
                   </motion.div>
                 )}
                 {step === 3 && (
                   <motion.div 
                     initial={{ left: '70%', opacity: 1, rotate: 180 }} 
                     animate={{ left: '20%' }} 
                     transition={{ duration: 0.8 }}
                     className="absolute top-1/2 transform -translate-y-1/2 text-emerald-400 origin-center"
                   >
                     <ArrowRight size={48} />
                     <div className="absolute top-6 left-0 transform rotate-180 whitespace-nowrap text-xs bg-slate-900 px-1">Response (Data)</div>
                   </motion.div>
                 )}
              </>
            )}

            {mode === 'async' && (
              <>
                {step === 1 && (
                   <motion.div 
                     initial={{ left: '20%', opacity: 1 }} 
                     animate={{ left: '45%' }} 
                     transition={{ duration: 0.6 }}
                     className="absolute top-1/2 transform -translate-y-1/2 text-indigo-400"
                   >
                     <ArrowRight size={32} />
                     <span className="absolute -top-6 whitespace-nowrap text-xs bg-slate-900 px-1">Event</span>
                   </motion.div>
                )}
                {step === 3 && (
                   <motion.div 
                     initial={{ left: '55%', opacity: 1 }} 
                     animate={{ left: '75%' }} 
                     transition={{ duration: 0.6 }}
                     className="absolute top-1/2 transform -translate-y-1/2 text-indigo-400"
                   >
                     <ArrowRight size={32} />
                     <span className="absolute -top-6 whitespace-nowrap text-xs bg-slate-900 px-1">Consume</span>
                   </motion.div>
                )}
              </>
            )}
          </div>
        )}

      </Card>

      <div className="flex flex-col items-center gap-4">
        <Button onClick={runSimulation} disabled={animating} className="text-lg px-8">
          {mode === 'sync' ? 'Send Sync Request' : 'Publish Event'}
        </Button>
        <p className="text-slate-400 h-6">
          {mode === 'sync' 
             ? (step === 2 ? "Service A is stuck waiting..." : "Synchronous: Direct coupling.") 
             : (step === 2 ? "Service A continues work immediately!" : "Asynchronous: Fire and forget.")}
        </p>
      </div>
    </div>
  );
};