import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Users, Sparkles, AlertCircle } from 'lucide-react';
import { MESSAGES } from '../constants';
import { cn } from '../lib/utils';

export default function Inbox() {
  return (
    <div className="space-y-10 pb-32">
      <header className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest font-medium text-on-surface-variant">COMMUNICATIONS</p>
        <h2 className="text-3xl font-light tracking-tight text-[#cdbdff]">Unified Inbox</h2>
      </header>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        <button className="px-5 py-2 rounded-full bg-primary-container text-on-primary-container text-sm font-medium flex items-center gap-2 whitespace-nowrap">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          All Sources
        </button>
        <button className="px-5 py-2 rounded-full bg-surface-container text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap">Gmail</button>
        <button className="px-5 py-2 rounded-full bg-surface-container text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap">WhatsApp</button>
        <button className="px-5 py-2 rounded-full bg-surface-container text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors whitespace-nowrap">Teams</button>
      </div>

      <div className="space-y-4">
        {MESSAGES.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "p-5 rounded-2xl border transition-all flex gap-4",
              msg.isPriority 
                ? "bg-surface-container-low border-primary/20 shadow-lg shadow-primary/5" 
                : "bg-surface-container border-transparent hover:border-outline-variant/20"
            )}
          >
            <div className="relative shrink-0">
              <img src={msg.avatar} alt={msg.sender} className="w-12 h-12 rounded-xl object-cover" />
              <div className={cn(
                "absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface-container",
                msg.source === 'Gmail' ? "bg-[#EA4335]" : msg.source === 'WhatsApp' ? "bg-[#25D366]" : "bg-[#5059C9]"
              )}>
                {msg.source === 'Gmail' ? <Mail className="w-2.5 h-2.5 text-white" /> : msg.source === 'WhatsApp' ? <MessageSquare className="w-2.5 h-2.5 text-white" /> : <Users className="w-2.5 h-2.5 text-white" />}
              </div>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-bold text-on-surface">{msg.sender}</h4>
                <span className="text-[10px] text-on-surface-variant font-medium">{msg.time}</span>
              </div>
              {msg.subject && <p className="text-xs font-semibold text-on-surface">{msg.subject}</p>}
              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{msg.content}</p>
              <div className="flex gap-2 pt-2">
                {msg.isPriority && (
                  <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[10px] font-bold uppercase tracking-tight flex items-center gap-1">
                    <AlertCircle className="w-2.5 h-2.5" />
                    High Priority
                  </span>
                )}
                {msg.isAiSummarized && (
                  <span className="px-2 py-0.5 rounded-full bg-tertiary-container/30 text-tertiary text-[10px] font-bold uppercase tracking-tight flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    AI Summarized
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
