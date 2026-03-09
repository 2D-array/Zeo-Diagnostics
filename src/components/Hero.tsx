import { motion } from 'motion/react';
import { ArrowRight, Microscope, ShieldCheck, Zap, Activity } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Leading Medical Equipment Dealer in Mumbai
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-text-base">
              Precision <span className="text-gradient">Diagnostics</span> <br />
              For Better Healthcare
            </h1>
            
            <p className="text-lg text-text-muted mb-8 max-w-xl leading-relaxed">
              Zeo Diagnostics specializes in high-quality diagnostic products, biochemistry reagents, and surgical instruments. Serving laboratory and healthcare needs with excellence since 2020.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#products" className="px-8 py-4 rounded-full bg-primary-500 hover:bg-primary-400 text-white font-medium transition-all shadow-[0_0_20px_rgba(var(--primary-500),0.4)] hover:shadow-[0_0_30px_rgba(var(--primary-500),0.6)] flex items-center gap-2">
                Explore Products <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#contact" className="px-8 py-4 rounded-full glass hover:bg-bg-surface text-text-base font-medium transition-all border border-border">
                Contact Us
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, label: 'Certified Quality' },
                { icon: Zap, label: 'Fast Delivery' },
                { icon: Microscope, label: 'Advanced Tech' },
              ].map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + (idx * 0.1) }}
                  className="flex flex-col gap-2"
                >
                  <div className="w-10 h-10 rounded-lg bg-bg-surface flex items-center justify-center border border-border">
                    <feature.icon className="w-5 h-5 text-primary-500" />
                  </div>
                  <span className="text-sm font-medium text-text-muted">{feature.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative lg:h-[600px] flex items-center justify-center perspective-1000"
          >
            {/* Three.js Canvas */}
            <div className="absolute inset-0 z-0">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#0ea5e9" />
                
                <Float speed={2} rotationIntensity={1} floatIntensity={2}>
                  <Sphere args={[1.5, 64, 64]}>
                    <MeshDistortMaterial 
                      color="#3b82f6" 
                      attach="material" 
                      distort={0.4} 
                      speed={2} 
                      roughness={0.2}
                      metalness={0.8}
                      wireframe={true}
                      transparent
                      opacity={0.3}
                    />
                  </Sphere>
                </Float>

                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
              </Canvas>
            </div>

            {/* Glass cards floating over 3D canvas */}
            <div className="relative z-10 w-full max-w-md aspect-square pointer-events-none">
              <motion.div 
                className="absolute top-10 left-0 w-48 h-64 glass-card rounded-2xl p-6 flex flex-col justify-between"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Microscope className="w-10 h-10 text-primary-500" />
                <div>
                  <div className="text-lg font-bold text-text-base mb-1">Advanced Tech</div>
                  <div className="text-xs text-text-muted">Diagnostic Equipment</div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-10 right-0 w-56 h-48 glass-card rounded-2xl p-6 flex flex-col justify-between border-primary-500/30"
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <Activity className="w-12 h-12 text-accent" />
                <div>
                  <div className="text-lg font-bold text-text-base mb-1">High Precision</div>
                  <div className="text-xs text-text-muted">Digital Chemistry Analyzers</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
