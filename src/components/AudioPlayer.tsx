import React from 'react';
import { motion } from 'motion/react';
import { Headphones, Play, SkipBack, SkipForward, Share2, Cast, Volume2 } from 'lucide-react';

export default function AudioPlayer() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-8 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[60%] bg-primary-container/10 blur-[120px] rounded-full -z-10 opacity-30" />
      
      <div className="w-full max-w-md aspect-square relative mb-12">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-container to-primary rounded-2xl opacity-20 transform rotate-3" />
        <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl border border-outline-variant/10">
          <img 
            src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover"
            alt="Audio cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent flex flex-col justify-end p-8">
            <span className="inline-block px-3 py-1 bg-tertiary/20 text-tertiary text-[10px] uppercase tracking-widest font-bold rounded-full border border-tertiary/30 mb-4 w-fit">
              AI Summarized
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-on-surface mb-2">Today's AI News Digest</h2>
            <p className="text-on-surface-variant text-sm font-medium">Curated Insights • 12 min left</p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md space-y-10">
        <div className="space-y-3">
          <div className="relative w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-primary-container to-primary rounded-full shadow-[0_0_15px_rgba(205,189,255,0.4)]" />
          </div>
          <div className="flex justify-between w-full">
            <span className="text-on-surface-variant text-[10px] font-medium opacity-60">04:20</span>
            <span className="text-on-surface-variant text-[10px] font-medium opacity-60">-07:40</span>
          </div>
        </div>

        <div className="flex items-center justify-between w-full">
          <button className="w-14 h-14 flex items-center justify-center text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition-all active:scale-90 border border-outline-variant/10">
            <SkipBack className="w-6 h-6" />
          </button>
          <button className="w-20 h-20 flex items-center justify-center bg-gradient-to-br from-primary-container to-primary rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
            <Play className="w-8 h-8 text-on-primary fill-current" />
          </button>
          <button className="w-14 h-14 flex items-center justify-center text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition-all active:scale-90 border border-outline-variant/10">
            <SkipForward className="w-6 h-6" />
          </button>
        </div>

        <div className="flex justify-center gap-12 text-on-surface-variant">
          <button className="hover:text-primary transition-colors"><Share2 className="w-5 h-5" /></button>
          <button className="hover:text-primary transition-colors"><Cast className="w-5 h-5" /></button>
          <button className="hover:text-primary transition-colors"><Volume2 className="w-5 h-5" /></button>
        </div>
      </div>
    </div>
  );
}
