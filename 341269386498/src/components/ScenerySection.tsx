import { motion } from 'framer-motion';
import { useContext } from 'react';
import { ThemeContext } from '@/contexts/themeContext';

interface Scenery {
  name: string;
  description: string;
  image: string;
}

interface ScenerySectionProps {
  sceneries: Scenery[];
}

export default function ScenerySection({ sceneries }: ScenerySectionProps) {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className={`rounded-xl p-5 shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center mb-5">
        <i className="fa-solid fa-mountain text-xl sm:text-2xl mr-3 text-green-500"></i>
        <h2 className="text-xl sm:text-2xl font-bold">节气美景</h2>
      </div>
      
      <div className="grid grid-cols-1 gap-4 sm:gap-6">
        {sceneries.map((scenery, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="overflow-hidden rounded-lg"
          >
            <div className="relative h-48 sm:h-64 md:h-80 overflow-hidden">
              <img 
                src={scenery.image} 
                alt={scenery.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end`}>
                <div className="p-4 sm:p-6 text-white">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{scenery.name}</h3>
                </div>
              </div>
            </div>
            <div className={`p-4 ${theme === 'dark' ? 'bg-gray-850 text-gray-300' : 'bg-gray-50 text-gray-700'}`}>
              <p className="text-sm sm:text-base">{scenery.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}