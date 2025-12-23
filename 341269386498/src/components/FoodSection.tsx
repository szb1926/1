import { motion } from 'framer-motion';
import { useContext } from 'react';
import { ThemeContext } from '@/contexts/themeContext';

interface Food {
  name: string;
  description: string;
  image: string;
}

interface FoodSectionProps {
  foods: Food[];
}

export default function FoodSection({ foods }: FoodSectionProps) {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className={`rounded-xl p-5 shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center mb-5">
        <i className="fa-solid fa-utensils text-xl sm:text-2xl mr-3 text-amber-500"></i>
        <h2 className="text-xl sm:text-2xl font-bold">节气美食</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {foods.map((food, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={`flex flex-col sm:flex-row rounded-lg overflow-hidden border ${
              theme === 'dark' ? 'border-gray-700' : 'border-gray-100'
            }`}
          >
            <div className="w-full sm:w-1/3 h-36 sm:h-40 overflow-hidden">
              <img 
                src={food.image} 
                alt={food.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className={`p-4 w-full sm:w-2/3 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className="text-base sm:text-lg font-semibold mb-2">{food.name}</h3>
              <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                {food.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}