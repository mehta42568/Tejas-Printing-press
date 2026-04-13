import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  const phoneNumber = '+910000000000'; // Replace with real number
  const message = 'Hello Tejas Printing! I would like to get a quote for a printing order.';

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <div className="bg-[#25D366] p-4 rounded-full shadow-lg text-white hover:bg-[#1DA851] transition-transform group-hover:scale-110">
        <MessageCircle size={28} className="icon" />
      </div>
      <div className="absolute right-full mr-4 bg-white text-gray-900 py-2 px-4 rounded-lg shadow-xl font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity scale-95 group-hover:scale-100 pointer-events-none">Get a Free Quote!</div>
    </a>
  );
};

export default FloatingWhatsApp;
