import { motion } from 'framer-motion';
import { Printer, Image as ImageIcon, MapPin, CreditCard, Mail, FileText, Smartphone } from 'lucide-react';

const Services = () => {
  const servicesList = [
    { title: 'Flex Banner Printing', desc: 'High-quality banners for events, shops & promotions. Durable and vibrant colors.', icon: <Printer size={32} /> },
    { title: 'Poster Printing', desc: 'Eye-catching designs for marketing and awareness campaigns.', icon: <ImageIcon size={32} /> },
    { title: 'Visiting Cards', desc: 'Premium business cards with modern designs, matte, and gloss finishes available.', icon: <CreditCard size={32} /> },
    { title: 'Wedding Cards', desc: 'Customized and elegant invitation cards for your special day.', icon: <Mail size={32} /> },
    { title: 'Pamphlets & Flyers', desc: 'Perfect for promotions, advertising, and local distributions.', icon: <FileText size={32} /> },
    { title: 'Digital Printing', desc: 'Fast, accurate, and high-definition digital printing solutions for various needs.', icon: <Smartphone size={32} /> }
  ];

  return (
    <div className="w-full">
      <div className="pt-32 pb-16 bg-gradient-to-b from-primary/10 to-transparent border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold font-heading mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            Our <span className="text-primary">Services</span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          >
            A Complete Range of Printing Solutions
          </motion.p>
        </div>
      </div>

      <section className="py-20 relative">
        {/* Ambient background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((srv, idx) => (
              <motion.div 
                key={idx}
                className="glass-card p-8 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent hover:border-t-primary"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6 shadow-[0_0_15px_rgba(255,124,0,0.3)]">
                  {srv.icon}
                </div>
                <h3 className="text-2xl font-bold font-heading text-white mb-3">{srv.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow">{srv.desc}</p>
                <div className="mt-auto">
                  <a href="tel:+910000000000" className="inline-block py-2.5 px-6 rounded-full font-medium text-white border border-primary/50 hover:bg-primary/20 transition-colors w-full text-center">
                    Order Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 mb-10">
         <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 text-center glass-card p-12 bg-gradient-to-b from-dark to-primary/5">
            <h2 className="text-3xl font-bold font-heading text-white mb-4">Need a custom design?</h2>
            <p className="text-gray-300 mb-8 text-lg">Our expert team is here to help bring your ideas to life.</p>
            <a href="https://wa.me/910000000000" className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(255,124,0,0.4)] hover:shadow-[0_0_30px_rgba(255,124,0,0.6)] transition-all transform hover:scale-105" target="_blank" rel="noreferrer">
                Chat on WhatsApp
            </a>
         </div>
      </section>
    </div>
  );
};

export default Services;
