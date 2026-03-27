import React from 'react';
import { motion } from 'motion/react';
import { CAR_MODELS } from '../constants';
import { CarModel } from '../types';
import { ChevronRight, Zap, Gauge } from 'lucide-react';

interface CarListProps {
  onSelect: (car: CarModel) => void;
}

export default function CarList({ onSelect }: CarListProps) {
  return (
    <div className="space-y-8 pb-32">
      <header className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest font-medium text-on-surface-variant">Ayvens Premium Selection</p>
        <h2 className="text-3xl font-light tracking-tight text-[#cdbdff]">Electric Explorer</h2>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {CAR_MODELS.map((car, index) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelect(car)}
            className="group relative bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant/10 hover:border-primary/30 transition-all cursor-pointer"
          >
            <div className="aspect-[21/9] overflow-hidden">
              <img 
                src={car.image} 
                alt={car.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="p-6 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-primary font-bold">{car.brand}</p>
                <h3 className="text-xl font-bold text-on-surface">{car.name}</h3>
                <div className="flex gap-4 pt-2">
                  <div className="flex items-center gap-1 text-[10px] text-on-surface-variant">
                    <Zap className="w-3 h-3 text-tertiary" />
                    {car.specs.range}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-on-surface-variant">
                    <Gauge className="w-3 h-3 text-primary" />
                    {car.specs.acceleration}
                  </div>
                </div>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                <ChevronRight className="w-6 h-6" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
