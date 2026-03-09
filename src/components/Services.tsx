import { motion } from 'motion/react';
import { Settings, Truck, Wrench, PhoneCall } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: 'Equipment Installation',
      description: 'Professional installation of diagnostic machines and operation theatre lights by certified technicians.',
      icon: Settings,
    },
    {
      title: 'Maintenance & Repair',
      description: 'Regular servicing and prompt repair of medical equipment to ensure uninterrupted healthcare delivery.',
      icon: Wrench,
    },
    {
      title: 'Wholesale Supply',
      description: 'Bulk supply of biochemistry reagents, rapid test kits, and medicines at competitive wholesale rates.',
      icon: Truck,
    },
    {
      title: '24/7 Support',
      description: 'Dedicated customer support for all your diagnostic requirements and technical queries.',
      icon: PhoneCall,
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-text-base"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-text-muted max-w-2xl mx-auto"
          >
            Beyond supplying top-tier equipment, we act as a comprehensive service provider for various healthcare and diagnostic requirements.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-8 rounded-2xl flex gap-6 group hover:bg-bg-surface transition-colors border border-border"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-500" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-base mb-3">{service.title}</h3>
                <p className="text-text-muted leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
