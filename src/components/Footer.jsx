import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark/80 pt-16 border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
        <div className="flex flex-col space-y-4">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/logo.png" alt="Tejas Flex Printing" className="w-12 h-12" />
            <div>
              <h3 className="text-xl font-bold font-heading">Tejas Printing & Press</h3>
              <p className="text-sm text-gray-400 mt-1">Premium printing solutions for businesses and individuals.</p>
            </div>
          </Link>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="w-10 h-10 rounded-full glass hover:bg-primary text-white flex items-center justify-center transition-colors"><FaFacebook size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full glass hover:bg-primary text-white flex items-center justify-center transition-colors"><FaInstagram size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full glass hover:bg-primary text-white flex items-center justify-center transition-colors"><FaTwitter size={20} /></a>
          </div>
        </div>

        <div className="flex flex-col">
          <h4 className="text-lg font-heading font-semibold mb-4 border-b border-glass-border pb-2 w-max">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-gray-400 hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/about" className="text-gray-400 hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/services" className="text-gray-400 hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/gallery" className="text-gray-400 hover:text-primary transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="text-gray-400 hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="text-lg font-heading font-semibold mb-4 border-b border-glass-border pb-2 w-max">Our Services</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-primary cursor-pointer transition-colors">Flex Banner Printing</li>
            <li className="hover:text-primary cursor-pointer transition-colors">Visiting Cards</li>
            <li className="hover:text-primary cursor-pointer transition-colors">Wedding Cards</li>
            <li className="hover:text-primary cursor-pointer transition-colors">Digital Printing</li>
            <li className="hover:text-primary cursor-pointer transition-colors">Poster & Pamphlets</li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="text-lg font-heading font-semibold mb-4 border-b border-glass-border pb-2 w-max">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
              <span className="text-gray-400">Islampur, Nalanda, Bihar 801303</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={20} className="text-primary flex-shrink-0" />
              <span className="text-gray-400">+91 000 000 0000</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={20} className="text-primary flex-shrink-0" />
              <span className="text-gray-400">info@tejasprinting.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-glass-border py-6 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Tejas Flex Printing & Press. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
