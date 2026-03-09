import { motion } from 'motion/react';

export default function ParallaxText({ baseVelocity = 1, children }: { baseVelocity?: number, children: string }) {
  const direction = baseVelocity > 0 ? 1 : -1;
  const duration = 20 / Math.abs(baseVelocity);

  return (
    <div className="overflow-hidden whitespace-nowrap flex items-center py-6 bg-bg-surface/30 border-y border-border backdrop-blur-sm relative">
      {/* Gradient masks for smooth fade on edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-bg-base to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-bg-base to-transparent z-10 pointer-events-none" />

      <motion.div 
        className="font-display font-bold uppercase text-2xl md:text-4xl leading-none flex items-center whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent tracking-widest"
        animate={{ x: direction === 1 ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration }}
        style={{ willChange: "transform" }}
      >
        {/* Duplicate the text enough times to ensure seamless looping */}
        {[...Array(8)].map((_, i) => (
          <span key={i} className="mx-4 inline-block">
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
