import { motion } from 'framer-motion';
import { Target, Award, Clock, ThumbsUp } from 'lucide-react';

const About = () => {
  return (
    <div className="w-full text-white">

      {/* HERO */}
      <div className="pt-32 pb-16 bg-gradient-to-b from-red-900/20 to-transparent border-b border-gray-800 text-center">
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          About <span className="text-red-500">Us</span>
        </motion.h1>
        <p className="text-gray-400">Premium Printing Services in Islampur, Nalanda</p>
      </div>

      {/* SECTION 1 */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">Tejas Flex Printing & Press</h2>
          <p className="text-red-500 text-lg mb-4">Your Trusted Printing Partner</p>

          <p className="text-gray-300 mb-4">
            We provide high-quality flex and digital printing services with modern machines and expert design support. Our goal is to deliver premium results with fast turnaround time.
          </p>

          <p className="text-gray-300">
            From banners to business cards, we ensure every print reflects professionalism and perfection.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="flex items-center gap-2"><Target className="text-red-500" /> Precision</div>
            <div className="flex items-center gap-2"><Award className="text-red-500" /> Quality</div>
            <div className="flex items-center gap-2"><Clock className="text-red-500" /> Fast Delivery</div>
            <div className="flex items-center gap-2"><ThumbsUp className="text-red-500" /> Satisfaction</div>
          </div>
        </motion.div>

        <motion.img
          src="/modern-printing-press.jpg"
          className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        />
      </section>

      {/* SECTION 2 - DIRECTOR */}
      <section className="py-20 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">

          <motion.img
            src="/siv.jpg"
            className="rounded-2xl shadow-xl w-[300px] h-[400px] object-cover mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          />

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Director Message</h2>
            <p className="text-red-500 mb-3 text-xl font-medium">Shivshankar Kumar</p>

            <p className="text-gray-300 mb-4">
              As the director of Tejas Flex Printing & Press, my mission is to provide high-quality printing services with honesty and dedication.
            </p>

            <p className="text-gray-300">
              We continuously upgrade our technology and focus on customer satisfaction to build long-term trust in our local community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - GALLERY */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Work</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.img
            src="/modern-printing-press.jpg"
            className="rounded-xl w-full h-[250px] object-cover"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="/hands-working-network.jpg"
            className="rounded-xl w-full h-[250px] object-cover"
            whileHover={{ scale: 1.05 }}
          />
          <motion.img
            src="/gallery-image-3.jpg"
            className="rounded-xl w-full h-[250px] object-cover bg-white"
            whileHover={{ scale: 1.05 }}
          />
        </div>
      </section>

    </div>
  );
};

export default About;