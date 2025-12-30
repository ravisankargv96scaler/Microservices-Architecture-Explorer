import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Search, AlertOctagon, CheckCircle } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface LogEntry {
  id: number;
  msg: string;
  type: 'info' | 'error' | 'success';
}

export const TabChallenges: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [visited, setVisited] = useState<number[]>([]);
  const [foundError, setFoundError] = useState(false);

  const services = [
    { id: 1, name: "Gateway", x: 50, y: 150, next: [2, 3] },
    { id: 2, name: "Auth", x: 200, y: 50, next: [] },
    { id: 3, name: "Orders", x: 200, y: 250, next: [4, 5] },
    { id: 4, name: "Inventory", x: 350, y: 150, next: [] },
    { id: 5, name: "Payment", x: 350, y: 350, next: [] }, // The Bug
  ];

  const handleServiceClick = (id: number) => {
    if (visited.includes(id)) return;
    setVisited(prev => [...prev, id]);

    let newLog: LogEntry;

    switch (id) {
      case 1:
        newLog = { id: 1, msg: "Gateway: Received request. Routing to Auth(2) and Orders(3)...", type: 'info' };
        break;
      case 2:
        newLog = { id: 2, msg: "Auth: Token verified. User OK.", type: 'success' };
        break;
      case 3:
        newLog = { id: 3, msg: "Orders: Creating order. Checking Inventory(4) and Charging Payment(5)...", type: 'info' };
        break;
      case 4:
        newLog = { id: 4, msg: "Inventory: Items reserved. OK.", type: 'success' };
        break;
      case 5:
        newLog = { id: 5, msg: "Payment: CONNECTION TIMEOUT to Banking Provider!", type: 'error' };
        setFoundError(true);
        break;
      default:
        newLog = { id: 0, msg: "Unknown", type: 'info' };
    }

    setLogs(prev => [...prev, newLog]);
  };

  const reset = () => {
    setLogs([]);
    setVisited([]);
    setFoundError(false);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">The Trade-offs: Complexity</h2>
        <p className="text-slate-400">Distributed systems mean distributed problems. Find the failure.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 h-[600px] lg:h-[500px]">
        
        {/* The Maze */}
        <Card className="lg:col-span-2 relative bg-slate-900 overflow-hidden">
          <div className="absolute top-4 left-4 bg-slate-800 px-3 py-1 rounded text-xs font-mono text-slate-400 z-20">
            Scenario: User reports "Order Failed"
          </div>

          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {services.map(svc => 
              svc.next.map(targetId => {
                const target = services.find(s => s.id === targetId);
                if (!target) return null;
                return (
                  <line 
                    key={`${svc.id}-${target.id}`}
                    x1={`${svc.x / 5}%`} 
                    y1={svc.y} 
                    x2={`${target.x / 5}%`} 
                    y2={target.y} 
                    stroke="#334155" 
                    strokeWidth="2" 
                  />
                );
              })
            )}
          </svg>

          {services.map((svc) => (
             <motion.button
               key={svc.id}
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.95 }}
               onClick={() => handleServiceClick(svc.id)}
               className={`absolute w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center z-10 shadow-xl transition-colors duration-300
                 ${visited.includes(svc.id) 
                    ? (svc.id === 5 ? 'bg-red-900/80 border-red-500' : 'bg-emerald-900/80 border-emerald-500') 
                    : 'bg-slate-800 border-slate-600 hover:border-sky-400'
                 }`}
               style={{ 
                 left: `calc(${svc.x / 5}% - 3rem)`, 
                 top: `calc(${svc.y}px - 3rem)` 
               }}
             >
               <Activity size={24} className={visited.includes(svc.id) ? 'text-white' : 'text-slate-400'} />
               <span className="text-xs font-bold mt-1 text-slate-200">{svc.name}</span>
               {visited.includes(svc.id) && (
                 <div className="absolute -top-2 -right-2 bg-slate-900 rounded-full">
                   {svc.id === 5 
                     ? <AlertOctagon size={20} className="text-red-500" /> 
                     : <CheckCircle size={20} className="text-emerald-500" />
                   }
                 </div>
               )}
             </motion.button>
          ))}
          
          {foundError && (
             <div className="absolute bottom-4 right-4 animate-bounce z-20">
               <div className="bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg font-bold">
                 Found the bug!
               </div>
             </div>
          )}
        </Card>

        {/* The Debug Console */}
        <Card title="Distributed Logs" className="flex flex-col h-full bg-black/40 font-mono text-sm">
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            {logs.length === 0 && (
              <div className="text-slate-600 italic text-center mt-10">
                <Search size={32} className="mx-auto mb-2 opacity-50" />
                Click services to trace the request...
              </div>
            )}
            {logs.map((log, idx) => (
              <div key={idx} className={`p-2 rounded border-l-2 ${
                log.type === 'error' ? 'bg-red-900/20 border-red-500 text-red-300' :
                log.type === 'success' ? 'bg-emerald-900/20 border-emerald-500 text-emerald-300' :
                'bg-slate-800 border-sky-500 text-sky-100'
              }`}>
                <span className="opacity-50 text-xs block mb-1">timestamp: {Date.now() + idx}</span>
                {log.msg}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-700">
            <Button onClick={reset} variant="outline" className="w-full">
              Clear Logs & Reset
            </Button>
          </div>
        </Card>

      </div>
    </div>
  );
};