import { motion } from 'motion/react';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Icosahedron, MeshWobbleMaterial, Float } from '@react-three/drei';

export default function About() {
  const stats = [
    { label: 'Established', value: '2020', icon: Building2 },
    { label: 'Team Size', value: 'Upto 10', icon: Users },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-text-base"
          >
            About <span className="text-gradient">Zeo Diagnostics</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-text-muted text-lg leading-relaxed"
          >
            <p>
              Based in Kandivali East, Mumbai, <strong className="text-text-base">Zeo Diagnostics</strong> is a premier medical equipment dealer and service provider. Since our inception in 2020, we have been committed to elevating healthcare standards by providing top-tier diagnostic products.
            </p>
            <p>
              Under the leadership of our CEO, <strong className="text-text-base">Shudhakar Tiwari</strong>, we specialize in a comprehensive range of diagnostic equipment, including biochemistry reagents, surgical instruments, rapid test kits, and advanced analyzers.
            </p>
            <p>
              We pride ourselves on serving the laboratory and healthcare sectors with a wide array of products at highly competitive rates, ensuring that quality healthcare infrastructure is accessible to all.
            </p>
          </motion.div>

          <div className="relative">
            {/* 3D Background Element */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none scale-150">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Float speed={2} rotationIntensity={2} floatIntensity={2}>
                  <Icosahedron args={[2, 0]}>
                    <MeshWobbleMaterial 
                      color="#0ea5e9" 
                      attach="material" 
                      factor={0.5} 
                      speed={2} 
                      wireframe={true} 
                    />
                  </Icosahedron>
                </Float>
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
              </Canvas>
            </div>

            <div className="grid grid-cols-2 gap-4 relative z-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-border bg-bg-surface/60 backdrop-blur-xl"
                >
                  <stat.icon className="w-8 h-8 text-primary-500 mb-4" />
                  <div className="text-2xl font-bold text-text-base mb-1">{stat.value}</div>
                  <div className="text-sm text-text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
