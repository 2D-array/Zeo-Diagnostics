import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  TestTube, 
  Cross, 
  Lightbulb, 
  HeartPulse, 
  Stethoscope, 
  Download, 
  X 
} from 'lucide-react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isProductLoading, setIsProductLoading] = useState(false);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setIsProductLoading(true);
    setTimeout(() => {
      setIsProductLoading(false);
    }, 1200); // 1.2s loading animation
  };

  const categories = ['All', 'Diagnostic Equipment', 'Medical Supplies', 'Equipment'];

  const products = [
    {
      title: 'Immunoassay Analyzers',
      category: 'Diagnostic Equipment',
      icon: Activity,
      description: 'Advanced analyzers for precise and rapid immunoassay testing in clinical laboratories.',
      image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=800&auto=format&fit=crop',
      features: ['High throughput', 'Automated processing', 'Precise results', 'User-friendly interface'],
      specifications: {
        'Throughput': 'Up to 200 tests/hour',
        'Sample Type': 'Serum, Plasma, Urine',
        'Display': '10.4" Touch Screen'
      }
    },
    {
      title: 'Digital Chemistry Analyzers',
      category: 'Diagnostic Equipment',
      icon: TestTube,
      description: 'High-precision digital chemistry analyzers for accurate biochemical analysis.',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop',
      features: ['Fully automated', 'Low reagent consumption', 'Real-time monitoring', 'Extensive test menu'],
      specifications: {
        'Throughput': 'Up to 400 tests/hour',
        'Wavelength Range': '340-800nm',
        'Cuvettes': 'Reusable quartz'
      }
    },
    {
      title: 'ECG Machines',
      category: 'Diagnostic Equipment',
      icon: HeartPulse,
      description: 'Reliable and accurate electrocardiogram machines for cardiac monitoring.',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop',
      features: ['12-lead simultaneous acquisition', 'Built-in thermal printer', 'Digital filtering', 'Patient data storage'],
      specifications: {
        'Leads': 'Standard 12 leads',
        'Recording Mode': 'Auto/Manual/Rhythm',
        'Battery': 'Built-in rechargeable Li-ion'
      }
    },
    {
      title: 'Rapid Test Kits',
      category: 'Medical Supplies',
      icon: Cross,
      description: 'Including J Mitra Hepalisa and other rapid diagnostic kits for quick results.',
      image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?q=80&w=800&auto=format&fit=crop',
      features: ['High sensitivity', 'Quick results in 15 mins', 'Easy to use', 'Long shelf life'],
      specifications: {
        'Format': 'Cassette/Strip',
        'Storage': 'Room temperature',
        'Sample': 'Whole blood/Serum/Plasma'
      }
    },
    {
      title: 'Surgical Instruments',
      category: 'Medical Supplies',
      icon: Stethoscope,
      description: 'High-quality, durable surgical instruments for various medical procedures.',
      image: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?q=80&w=800&auto=format&fit=crop',
      features: ['Medical grade stainless steel', 'Ergonomic design', 'Autoclavable', 'Corrosion resistant'],
      specifications: {
        'Material': 'Surgical Grade Stainless Steel',
        'Finish': 'Satin/Mirror',
        'Sterilization': 'Autoclavable up to 134°C'
      }
    },
    {
      title: 'Operation Theatre Lights',
      category: 'Equipment',
      icon: Lightbulb,
      description: 'Advanced illumination solutions for operation theatres ensuring optimal visibility.',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
      features: ['Shadowless illumination', 'Adjustable color temperature', 'LED technology', 'Sterilizable handle'],
      specifications: {
        'Illuminance': 'Up to 160,000 Lux',
        'Color Temp': '3500K - 5000K',
        'LED Life': '> 50,000 hours'
      }
    }
  ];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="products" className="py-24 relative bg-bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-4 text-text-base"
            >
              Our <span className="text-gradient">Products</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="w-24 h-1 bg-primary-500 rounded-full mb-6"
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-text-muted max-w-2xl"
            >
              We offer a comprehensive range of high-quality diagnostic products and medical equipment at competitive rates.
            </motion.p>
          </div>
          
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="block">
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500/10 text-primary-500 hover:bg-primary-500 hover:text-white transition-all border border-primary-500/20"
            >
              <Download className="w-5 h-5"/>
              Download Catalog
            </motion.button>
          </a>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category 
                  ? 'bg-primary-500 text-white shadow-[0_0_15px_rgba(var(--primary-500),0.4)]' 
                  : 'bg-bg-base text-text-muted hover:text-text-base border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.title}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer border border-border hover:border-primary-500/50 transition-all duration-300 flex flex-col h-full"
                onClick={() => handleProductClick(product)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-base to-transparent opacity-80" />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-bg-surface/80 backdrop-blur-sm flex items-center justify-center border border-border group-hover:bg-primary-500 group-hover:border-primary-500 transition-colors">
                    <product.icon className="w-5 h-5 text-text-base group-hover:text-white" />
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-xs font-semibold tracking-wider text-primary-500 uppercase bg-primary-500/10 px-2 py-1 rounded backdrop-blur-sm border border-primary-500/20 inline-block">
                      {product.category}
                    </div>
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-text-base mb-3 group-hover:text-primary-500 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                    {product.description}
                  </p>
                  <div className="flex items-center text-sm font-medium text-primary-500 mt-auto">
                    View Details <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-bg-base/80 backdrop-blur-sm"
              onClick={() => setSelectedProduct(null)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[400px] max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-bg-base/50 flex items-center justify-center text-text-base hover:bg-primary-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              {isProductLoading ? (
                <div className="w-full flex flex-col items-center justify-center p-12 min-h-[400px]">
                  <div className="relative flex items-center justify-center mb-8">
                    <motion.div
                      animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360],
                        borderRadius: ["20%", "50%", "20%"]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="w-16 h-16 border-2 border-primary-500/30 bg-primary-500/10 backdrop-blur-sm"
                    />
                    <motion.div
                      animate={{ 
                        scale: [1.2, 1, 1.2],
                        rotate: [360, 180, 0],
                        borderRadius: ["50%", "20%", "50%"]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        ease: "easeInOut" 
                      }}
                      className="absolute w-12 h-12 border-2 border-primary-400/50 bg-primary-400/20 backdrop-blur-sm"
                    />
                    <Activity className="absolute w-6 h-6 text-primary-500" />
                  </div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="text-primary-500 font-medium tracking-widest uppercase text-sm">
                      Loading Details
                    </div>
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                          className="w-1.5 h-1.5 rounded-full bg-primary-500"
                        />
                      ))}
                    </div>
                  </motion.div>
                </div>
              ) : (
                <>
                  <div className="md:w-1/2 h-64 md:h-auto relative">
                    <img 
                      src={selectedProduct.image} 
                      alt={selectedProduct.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-bg-surface to-transparent opacity-90 md:opacity-50" />
                  </div>
                  
                  <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto">
                    <div className="text-xs font-semibold tracking-wider text-primary-500 uppercase mb-2">
                      {selectedProduct.category}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-text-base mb-4">
                      {selectedProduct.title}
                    </h3>
                    <p className="text-text-muted mb-8">
                      {selectedProduct.description}
                    </p>
                    
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-text-base mb-3 border-b border-border pb-2">Key Features</h4>
                      <ul className="space-y-2">
                        {selectedProduct.features.map((feature: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-text-muted">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-8">
                      <h4 className="text-lg font-semibold text-text-base mb-3 border-b border-border pb-2">Specifications</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(selectedProduct.specifications).map(([key, value]) => (
                          <div key={key}>
                            <div className="text-xs text-text-muted uppercase tracking-wider">{key}</div>
                            <div className="text-sm font-medium text-text-base">{value as string}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button className="w-full py-3 rounded-lg bg-primary-500 hover:bg-primary-400 text-white font-bold transition-all shadow-[0_0_15px_rgba(var(--primary-500),0.4)]">
                      Request Quote for this Product
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
