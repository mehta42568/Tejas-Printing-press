import { motion } from 'framer-motion';

const Gallery = () => {
  // Use abstract placeholders since we don't have real dynamic photos
  const items = [1, 2, 3, 4, 5, 6];

  return (
    <div className="w-full">
      <div className="pt-32 pb-16 bg-gradient-to-b from-primary/10 to-transparent border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold font-heading mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            Our <span className="text-primary">Gallery</span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          >
            A glimpse into our high-quality premium prints.
          </motion.p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((i) => (
              <motion.div 
                key={i}
                className="glass-card aspect-[4/3] relative overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-dark/50 group-hover:bg-transparent transition-colors duration-500 z-10 flex items-center justify-center">
                  <div className="bg-black/60 backdrop-blur-sm text-white px-6 py-3 rounded-full font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-xl">
                    Premium Print #{i}
                  </div>
                </div>
                {/* Abstract pattern to simulate an image placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-600/20 z-0"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent z-0 opacity-50 mix-blend-overlay"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
