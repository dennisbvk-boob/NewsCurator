import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'motion/react';
import { ArrowLeft, Zap, Shield, Gauge, AlertCircle, Loader2 } from 'lucide-react';
import { CarModel } from '../types';

function Model({ url, onError }: { url: string; onError: () => void }) {
  try {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />;
  } catch (e) {
    useEffect(() => {
      onError();
    }, [onError]);
    return null;
  }
}

function FallbackBox() {
  return (
    <mesh>
      <boxGeometry args={[2, 1, 4]} />
      <meshStandardMaterial color="#cdbdff" wireframe />
    </mesh>
  );
}

interface CarExplorerProps {
  car: CarModel;
  onBack: () => void;
}

export default function CarExplorer({ car, onBack }: CarExplorerProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-surface flex flex-col"
    >
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-outline-variant/10 bg-surface/80 backdrop-blur-xl">
        <button onClick={onBack} className="p-2 hover:bg-surface-container rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <div className="text-center">
          <h2 className="text-xl font-bold tracking-tighter text-primary">{car.brand}</h2>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-medium">{car.name}</p>
        </div>
        <div className="w-10" />
      </div>

      {/* 3D Viewer */}
      <div className="flex-1 relative cursor-grab active:cursor-grabbing bg-surface-container-lowest/30">
        {isLoading && !hasError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Initializing 3D Environment...</p>
          </div>
        )}

        {hasError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center text-error mb-2">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-on-surface">3D Model Unavailable</h3>
            <p className="text-sm text-on-surface-variant max-w-xs">
              We're having trouble connecting to the 3D asset server. You can still view the vehicle specs below.
            </p>
          </div>
        )}

        <Canvas shadows gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={40} />
          <Suspense fallback={null}>
            <Stage
              environment="city"
              intensity={0.6}
            >
              {!hasError ? (
                <Model 
                  url={car.modelUrl} 
                  onError={() => {
                    setHasError(true);
                    setIsLoading(false);
                  }} 
                />
              ) : (
                <FallbackBox />
              )}
            </Stage>
            <OrbitControls 
              enablePan={false} 
              minPolarAngle={Math.PI / 4} 
              maxPolarAngle={Math.PI / 2.1} 
              makeDefault 
              autoRotate={!hasError}
              autoRotateSpeed={0.5}
            />
            <ContactShadows position={[0, -0.8, 0]} opacity={0.4} scale={15} blur={2.5} far={1} />
          </Suspense>
          <Environment preset="city" />
        </Canvas>

        {!hasError && !isLoading && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-surface-container-high/80 backdrop-blur-md rounded-full border border-outline-variant/20 text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">
            Rotate to explore
          </div>
        )}
      </div>

      {/* Specs Panel */}
      <div className="p-8 bg-surface-container-low rounded-t-[2rem] border-t border-outline-variant/10 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Zap className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Range</p>
            <p className="text-sm font-bold text-on-surface">{car.specs.range}</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary">
              <Gauge className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">0-100</p>
            <p className="text-sm font-bold text-on-surface">{car.specs.acceleration}</p>
          </div>
          <div className="text-center space-y-2">
            <div className="w-10 h-10 mx-auto rounded-xl bg-surface-container-highest flex items-center justify-center text-on-surface">
              <Shield className="w-5 h-5" />
            </div>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Top Speed</p>
            <p className="text-sm font-bold text-on-surface">{car.specs.topSpeed}</p>
          </div>
        </div>

        <button className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-xl font-bold uppercase tracking-widest text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
          Configure Lease
        </button>
      </div>
    </motion.div>
  );
}
