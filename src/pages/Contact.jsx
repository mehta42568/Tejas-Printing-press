import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="w-full">
      <div className="pt-32 pb-16 bg-gradient-to-b from-primary/10 to-transparent border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold font-heading mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            Contact <span className="text-primary">Us</span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          >
            Get in touch for fast & quality printing.
          </motion.p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div 
              className="glass-card p-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold font-heading text-white mb-2">We'd love to hear from you</h2>
              <p className="text-gray-400 mb-8">Whether you have a question about pricing, services, or need a custom quote, our team is ready to answer all your questions.</p>
              
              <div className="flex items-start space-x-6 mb-8 group">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-1">Location</h4>
                  <p className="text-gray-400">Islampur, Nalanda, Bihar 801303</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6 mb-8 group">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-1">Call Us</h4>
                  <p className="text-gray-400"><a href="tel:+910000000000" className="hover:text-primary transition-colors">+91 000 000 0000</a></p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-1">Email Us</h4>
                  <p className="text-gray-400"><a href="mailto:info@tejasprinting.com" className="hover:text-primary transition-colors">info@tejasprinting.com</a></p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="glass-card p-4 overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold font-heading text-white mb-4 px-2">Find Us Here</h3>
              <div className="flex-grow w-full h-[400px] lg:h-auto min-h-[300px] rounded-xl overflow-hidden border border-glass-border">
                <iframe 
                  title="Tejas Printing Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d14434.909062332168!2d85.1950346083597!3d25.143224749454845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2eb5001ffec1d%3A0xc34cc5bced539aa7!2sIslampur%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
