import { motion } from 'framer-motion';
import { Printer, Zap, DollarSign, PenTool, CheckCircle, ArrowRight, UserCheck, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/4"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            className="flex flex-col items-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span 
              className="inline-block py-1.5 px-4 rounded-full glass border border-primary/30 text-primary font-medium text-sm mb-6" 
              variants={fadeIn}
            >
              ⚡ Fast & Quality Printing in Islampur
            </motion.span>
            
            <motion.h1 
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading text-white leading-tight mb-6" 
              variants={fadeIn}
            >
              Premium Printing Solutions <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Delivered With Precision</span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed" 
              variants={fadeIn}
            >
              From flex banners to customized wedding cards, Tejas Flex Printing & Press is your trusted local partner for all high-quality printing needs.
            </motion.p>
            
            <motion.div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6" variants={fadeIn}>
              <a href="tel:+910000000000" className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(255,124,0,0.4)] hover:shadow-[0_0_30px_rgba(255,124,0,0.6)] transition-all transform hover:scale-105">
                Call Now for Service
              </a>
              <Link to="/services" className="w-full sm:w-auto glass hover:bg-glass-bg text-white px-8 py-4 rounded-full font-bold transition-colors border border-glass-border hover:border-primary/50">
                Explore Services
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-glass-border bg-black/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <motion.div className="glass-card p-8 flex flex-col items-center" whileHover={{ scale: 1.05 }}>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4">
                  <Activity size={32} />
                </div>
                <h3 className="text-4xl font-bold font-heading text-white mb-2">5000+</h3>
                <p className="text-gray-400 font-medium">Orders Completed</p>
             </motion.div>
             <motion.div className="glass-card p-8 flex flex-col items-center" whileHover={{ scale: 1.05 }}>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4">
                  <UserCheck size={32} />
                </div>
                <h3 className="text-4xl font-bold font-heading text-white mb-2">2500+</h3>
                <p className="text-gray-400 font-medium">Happy Clients</p>
             </motion.div>
             <motion.div className="glass-card p-8 flex flex-col items-center" whileHover={{ scale: 1.05 }}>
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-4">
                   <CheckCircle size={32} />
                </div>
                <h3 className="text-4xl font-bold font-heading text-white mb-2">100%</h3>
                <p className="text-gray-400 font-medium">Quality Guaranteed</p>
             </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">Our Premium <span className="text-primary">Services</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">We offer a wide variety of printing solutions tailored to your unique requirements.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { title: 'Flex Banner Printing', desc: 'High-quality banners for events & promotions', icon: <Printer size={28}/> },
              { title: 'Visiting Cards', desc: 'Premium business cards with modern designs', icon: <PenTool size={28}/> },
              { title: 'Wedding Cards', desc: 'Customized elegant invitation cards', icon: <Printer size={28}/> },
              { title: 'Digital Printing', desc: 'Fast and accurate printing solutions', icon: <Zap size={28}/> }
            ].map((service, index) => (
              <motion.div 
                key={index}
                className="glass-card p-8 flex flex-col items-start group hover:-translate-y-2 transition-transform duration-300 border-t-2 border-t-transparent hover:border-t-primary"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mb-6 shadow-[0_0_15px_rgba(255,124,0,0.3)]">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold font-heading text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">{service.desc}</p>
                <Link to="/services" className="text-primary font-medium flex items-center group-hover:underline mt-auto">
                  Learn more <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="inline-block py-3 px-8 rounded-full font-medium text-white border border-glass-border hover:border-primary glass transition-all hover:bg-primary/10">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-black/30 border-y border-glass-border relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
               className="flex flex-col space-y-6"
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
               variants={staggerContainer}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight">
                Why Choose <br/><span className="text-primary">Tejas Flex Printing?</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-4">
                We combine modern technology with local expertise to deliver the best printing results at affordable prices.
              </p>
              
              <ul className="space-y-6">
                <motion.li className="flex items-start space-x-4" variants={fadeIn}>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary flex-shrink-0 mt-1"><CheckCircle size={24}/></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Premium Quality</h4>
                    <p className="text-gray-400">Sharp, vibrant results that make your brand stand out.</p>
                  </div>
                </motion.li>
                <motion.li className="flex items-start space-x-4" variants={fadeIn}>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary flex-shrink-0 mt-1"><Zap size={24}/></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Fast Delivery</h4>
                    <p className="text-gray-400">On-time service without delays so you meet your deadlines.</p>
                  </div>
                </motion.li>
                <motion.li className="flex items-start space-x-4" variants={fadeIn}>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary flex-shrink-0 mt-1"><DollarSign size={24}/></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Affordable Pricing</h4>
                    <p className="text-gray-400">Best value for money guaranteed for all budgets.</p>
                  </div>
                </motion.li>
                <motion.li className="flex items-start space-x-4" variants={fadeIn}>
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary flex-shrink-0 mt-1"><PenTool size={24}/></div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">Custom Design</h4>
                    <p className="text-gray-400">Don't have a design? We bring your ideas to life.</p>
                  </div>
                </motion.li>
              </ul>
            </motion.div>
            
            <motion.div 
              className="relative w-full h-[600px] rounded-2xl overflow-hidden glass-card p-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-full h-full rounded-xl flex flex-col items-center justify-center bg-gradient-to-br from-dark to-primary/10 border border-glass-border">
                 <div className="text-center p-8">
                    <h3 className="text-4xl font-bold font-heading text-white mb-6">Tejas Quality Focus</h3>
                    <div className="flex justify-center mb-4 space-x-2">
                      {[1,2,3,4,5].map(star => <span key={star} className="text-3xl text-yellow-400">⭐</span>)}
                    </div>
                    <p className="text-xl text-primary font-medium">Top Rated Printing Service</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Power CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-8">
          <motion.div 
            className="glass-card p-12 md:p-16 text-center border-t-4 border-t-primary"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">Get Your Design Printed Today!</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Fast, Reliable & Affordable Printing in Islampur. Reach out for a free custom quote right now.</p>
            <a href="tel:+910000000000" className="inline-block bg-white text-dark hover:bg-gray-200 px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 uppercase tracking-wide">
              Contact Us Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
