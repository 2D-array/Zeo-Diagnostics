import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Lab Director',
      content: 'Zeo Diagnostics has been our primary supplier for biochemistry reagents. Their quality is unmatched and delivery is always on time.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Hospital Administrator',
      content: 'We recently installed their Operation Theatre Lights and ECG machines. Excellent service and very competitive pricing in Mumbai.',
      rating: 5,
    },
    {
      name: 'Dr. Amit Patel',
      role: 'Chief Pathologist',
      content: 'The digital chemistry analyzers we procured from Zeo are highly precise. Shudhakar and his team provide great after-sales support.',
      rating: 5,
    }
  ];

  return (
    <section id="reviews" className="py-24 relative bg-bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4 text-text-base"
          >
            Customer <span className="text-gradient">Reviews</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-6"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl relative border border-border"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-border" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-text-muted mb-8 italic relative z-10">"{review.content}"</p>
              <div>
                <div className="font-bold text-text-base">{review.name}</div>
                <div className="text-sm text-primary-500">{review.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
