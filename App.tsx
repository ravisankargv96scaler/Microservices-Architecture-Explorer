import React, { useState } from 'react';
import { TabConcept } from './components/TabConcept';
import { TabCharacteristics } from './components/TabCharacteristics';
import { TabCommunication } from './components/TabCommunication';
import { TabBenefits } from './components/TabBenefits';
import { TabChallenges } from './components/TabChallenges';
import { TabDecision } from './components/TabDecision';
import { LayoutGrid, List, MessageSquare, TrendingUp, AlertTriangle, CheckSquare } from 'lucide-react';

const tabs = [
  { id: 'concept', label: 'Concept', icon: LayoutGrid, component: TabConcept },
  { id: 'characteristics', label: 'Characteristics', icon: List, component: TabCharacteristics },
  { id: 'communication', label: 'Communication', icon: MessageSquare, component: TabCommunication },
  { id: 'benefits', label: 'Benefits', icon: TrendingUp, component: TabBenefits },
  { id: 'challenges', label: 'Trade-offs', icon: AlertTriangle, component: TabChallenges },
  { id: 'decision', label: 'Adoption', icon: CheckSquare, component: TabDecision },
];

function App() {
  const [activeTab, setActiveTab] = useState('concept');

  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || TabConcept;

  return (
    <div className="min-h-screen bg-blueprint-900 text-slate-100 font-sans selection:bg-sky-500/30">
      
      {/* Header */}
      <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-sky-600 p-2 rounded-lg shadow-lg shadow-sky-900/50">
                <LayoutGrid size={24} className="text-white" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400 hidden sm:block">
                Microservices Architecture Explorer
              </h1>
              <h1 className="text-xl font-bold text-sky-400 sm:hidden">Microservices</h1>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto custom-scrollbar">
          <nav className="flex space-x-1 sm:space-x-4 pb-0" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-3 py-4 text-sm font-medium border-b-2 whitespace-nowrap transition-colors duration-200
                    ${isActive 
                      ? 'border-sky-500 text-sky-400' 
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-600'}
                  `}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-fade-in">
           <ActiveComponent />
        </div>
      </main>

      <footer className="border-t border-slate-800 bg-slate-900 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>Designed for System Design Learning</p>
        </div>
      </footer>
    </div>
  );
}

export default App;