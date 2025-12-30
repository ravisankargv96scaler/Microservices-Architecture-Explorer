import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, PartyPopper } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

export const TabDecision: React.FC = () => {
  const [answers, setAnswers] = useState<{ [key: number]: boolean | null }>({
    1: null,
    2: null,
    3: null
  });
  const [showResult, setShowResult] = useState(false);

  const questions = [
    { id: 1, text: "Is your team larger than 20 developers?" },
    { id: 2, text: "Is the business domain highly complex with distinct contexts?" },
    { id: 3, text: "Do you need frequent, independent deployments?" }
  ];

  const handleAnswer = (id: number, val: boolean) => {
    setAnswers(prev => ({ ...prev, [id]: val }));
  };

  const calculateResult = () => {
    setShowResult(true);
  };

  const yesCount = Object.values(answers).filter(v => v === true).length;
  const isMicroservices = yesCount >= 2;

  const reset = () => {
    setAnswers({ 1: null, 2: null, 3: null });
    setShowResult(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Should you adopt Microservices?</h2>
        <p className="text-slate-400">It's not a silver bullet. Take the quiz.</p>
      </div>

      <Card className="p-8">
        {!showResult ? (
          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-700 pb-6 last:border-0">
                <p className="text-lg text-slate-200 font-medium">{q.text}</p>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleAnswer(q.id, true)}
                    className={`px-6 py-2 rounded-full font-bold transition-all ${
                      answers[q.id] === true 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/50 scale-105' 
                        : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleAnswer(q.id, false)}
                    className={`px-6 py-2 rounded-full font-bold transition-all ${
                      answers[q.id] === false 
                        ? 'bg-red-600 text-white shadow-lg shadow-red-900/50 scale-105' 
                        : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                    }`}
                  >
                    No
                  </button>
                </div>
              </div>
            ))}
            
            <div className="pt-4 flex justify-center">
              <Button 
                onClick={calculateResult} 
                disabled={Object.values(answers).some(v => v === null)}
                className="w-full md:w-auto text-lg px-12 py-3"
              >
                Analyze My Needs
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.5 }}
            >
              {isMicroservices ? (
                <div className="bg-gradient-to-br from-emerald-900 to-slate-900 p-8 rounded-2xl border-2 border-emerald-500 shadow-2xl shadow-emerald-900/50">
                   <PartyPopper size={64} className="text-emerald-400 mx-auto mb-4" />
                   <h3 className="text-3xl font-bold text-white mb-4">Go Microservices!</h3>
                   <p className="text-emerald-100 mb-6">
                     Your complexity and scale justify the operational overhead. You will benefit from the agility and independence.
                   </p>
                </div>
              ) : (
                <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-2xl border-2 border-indigo-500 shadow-2xl shadow-indigo-900/50">
                   <div className="mx-auto mb-4 w-16 h-16 bg-indigo-500 rounded flex items-center justify-center">
                     <span className="text-3xl">🏗</span>
                   </div>
                   <h3 className="text-3xl font-bold text-white mb-4">Stick with Monolith (for now)</h3>
                   <p className="text-indigo-100 mb-6">
                     Don't overcomplicate it! A modular monolith will likely serve you better, faster, and cheaper at your current scale.
                   </p>
                </div>
              )}
            </motion.div>
            
            <Button onClick={reset} variant="outline" className="mt-8">
              Take Quiz Again
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};