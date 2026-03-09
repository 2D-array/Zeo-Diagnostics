import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, FileText } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-text-base"
          >
            Get in <span className="text-gradient">Touch</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-2xl border border-border">
              <h3 className="text-2xl font-bold text-text-base mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-base mb-1">Location</div>
                    <p className="text-text-muted">Shop No. 34, MMRD Market, Vasant Pride, Near Surbhi Veg Restaurant, Thakur Complex, Kandivali East, Mumbai-400101, Maharashtra.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-base mb-1">Phone</div>
                    <p className="text-text-muted">8045788100</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-base mb-1">GST Details</div>
                    <p className="text-text-muted">No: 27BXYPR6714E1ZT<br/>Partner: Priyakshi Ror</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form className="glass-card p-8 rounded-2xl space-y-6 border border-border" onSubmit={(e) => e.preventDefault()}>
              <h3 className="text-2xl font-bold text-text-base mb-6">Send us a Message</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-bg-base border border-border rounded-lg px-4 py-3 text-text-base focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-text-muted">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-bg-base border border-border rounded-lg px-4 py-3 text-text-base focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-bg-base border border-border rounded-lg px-4 py-3 text-text-base focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-bg-base border border-border rounded-lg px-4 py-3 text-text-base focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button className="w-full py-4 rounded-lg bg-primary-500 hover:bg-primary-400 text-white font-bold transition-all shadow-[0_0_15px_rgba(var(--primary-500),0.4)] hover:shadow-[0_0_25px_rgba(var(--primary-500),0.6)]">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
