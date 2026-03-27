import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home as HomeIcon, Sparkles, Headphones, MessageSquare, Car, Search } from 'lucide-react';
import Home from './components/Home';
import Inbox from './components/Inbox';
import AudioPlayer from './components/AudioPlayer';
import CarList from './components/CarList';
import CarExplorer from './components/CarExplorer';
import { CarModel } from './types';
import { cn } from './lib/utils';

type Tab = 'home' | 'news' | 'audio' | 'inbox' | 'cars';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedCar, setSelectedCar] = useState<CarModel | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'inbox': return <Inbox />;
      case 'audio': return <AudioPlayer />;
      case 'cars': return <CarList onSelect={setSelectedCar} />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary/30 font-body">
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/20">
            <img 
              src="https://i.pravatar.cc/150?u=me" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-[#cdbdff]">The Curator</h1>
        </div>
        <button className="text-[#cdbdff] hover:text-tertiary transition-colors">
          <Search className="w-6 h-6" />
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Car Explorer Overlay */}
      <AnimatePresence>
        {selectedCar && (
          <CarExplorer 
            car={selectedCar} 
            onBack={() => setSelectedCar(null)} 
          />
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1b1b1e]/80 backdrop-blur-xl border-t border-outline-variant/10 px-4 pt-3 pb-8 rounded-t-[1.5rem] shadow-2xl">
        <div className="max-w-md mx-auto flex justify-around items-center">
          <NavButton 
            icon={<HomeIcon />} 
            label="Home" 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
          />
          <NavButton 
            icon={<Sparkles />} 
            label="News" 
            active={activeTab === 'news'} 
            onClick={() => setActiveTab('home')} 
          />
          <NavButton 
            icon={<Car />} 
            label="Cars" 
            active={activeTab === 'cars'} 
            onClick={() => setActiveTab('cars')} 
          />
          <NavButton 
            icon={<Headphones />} 
            label="Audio" 
            active={activeTab === 'audio'} 
            onClick={() => setActiveTab('audio')} 
          />
          <NavButton 
            icon={<MessageSquare />} 
            label="Inbox" 
            active={activeTab === 'inbox'} 
            onClick={() => setActiveTab('inbox')} 
          />
        </div>
      </nav>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 transition-all duration-300",
        active ? "text-[#cdbdff] scale-110" : "text-on-surface-variant/60 hover:text-tertiary"
      )}
    >
      <div className={cn("w-6 h-6", active && "fill-current")}>
        {icon}
      </div>
      <span className="text-[10px] uppercase tracking-widest font-bold">{label}</span>
    </button>
  );
}
