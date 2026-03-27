import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Headphones, Bookmark, Share2, Zap, X } from 'lucide-react';
import { NEWS_ITEMS } from '../constants';
import { cn } from '../lib/utils';

type Filter = 'AI' | 'World' | 'Cars';

const PAGE_SIZE = 3;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<Filter>('AI');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filter or search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeFilter, searchQuery]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const q = searchQuery.trim().toLowerCase();

  // When searching, ignore the category filter and search across all items
  const matchedItems = q
    ? NEWS_ITEMS.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      )
    : NEWS_ITEMS.filter(item => item.category === activeFilter);

  const visibleItems = matchedItems.slice(0, visibleCount);
  const hasMore = visibleCount < matchedItems.length;

  return (
    <div className="space-y-10 pb-32">
      {/* Header Section */}
      <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex justify-between items-end mb-2">
          <span className="text-[10px] uppercase tracking-widest font-medium text-on-surface-variant">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).toUpperCase()}
          </span>
          <div className="flex items-center gap-2 text-tertiary">
            <Zap className="w-3 h-3 fill-current" />
            <span className="text-[10px] font-bold uppercase tracking-widest">68°F SUNNY</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-[40px] md:text-[56px] leading-tight tracking-[-0.02em] font-light text-on-surface">
            {getGreeting()}, <span className="text-primary font-normal">Alex</span>.
          </h1>
          <p className="text-on-surface-variant max-w-md leading-relaxed">
            Your intelligence digest is ready. You have 3 priority updates since last night.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4">
          <div className="flex p-1 bg-surface-container-low rounded-xl w-fit border border-outline-variant/10">
            {(['AI', 'World', 'Cars'] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-medium transition-all",
                  activeFilter === f
                    ? "bg-surface-container-high text-primary shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface"
                )}
              >
                {f === 'AI' ? 'AI Feed' : f === 'World' ? 'World News' : 'Car News'}
              </button>
            ))}
          </div>
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
            <input
              type="text"
              placeholder="Search insights..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant/10 rounded-xl py-3 pl-11 pr-10 text-sm focus:ring-1 focus:ring-primary/50 focus:border-primary/50 outline-none transition-all placeholder:text-on-surface-variant/50"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-outline-variant/10 pb-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-widest font-medium text-on-surface-variant">Intelligent Digest</p>
            <h2 className="text-3xl font-light tracking-tight text-on-surface">Daily Synthesis</h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-tertiary/10 rounded-full border border-tertiary/20">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-tighter text-tertiary">Live AI Monitoring</span>
          </div>
        </div>
      </section>

      {/* Search result label */}
      {q && (
        <p className="text-sm text-on-surface-variant -mt-4">
          {matchedItems.length === 0
            ? `No results for "${searchQuery}"`
            : `${matchedItems.length} result${matchedItems.length !== 1 ? 's' : ''} for "${searchQuery}"`}
        </p>
      )}

      {/* Featured News */}
      <div className="grid grid-cols-1 gap-8">
        {visibleItems.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-xl bg-surface-container-low transition-all hover:bg-surface-container cursor-pointer"
            onClick={() => window.open(item.url, '_blank', 'noopener,noreferrer')}
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-primary/90 text-on-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-md">
                  {item.source}
                </span>
                <span className="bg-surface-dim/80 text-on-surface text-[10px] font-medium px-3 py-1 rounded-full backdrop-blur-md">
                  {item.readTime} read
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-semibold leading-snug text-on-surface group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-on-surface-variant leading-relaxed text-sm">
                {item.excerpt}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                <button className="flex items-center gap-2 text-tertiary group/btn">
                  <Headphones className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Listen as Podcast</span>
                </button>
                <div className="flex gap-4">
                  <Bookmark className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
                  <Share2 className="w-5 h-5 text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Load More */}
      {hasMore && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
            className="px-8 py-3 rounded-xl bg-surface-container-low border border-outline-variant/20 text-sm font-medium text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all"
          >
            Load more · {matchedItems.length - visibleCount} remaining
          </button>
        </div>
      )}
    </div>
  );
}
