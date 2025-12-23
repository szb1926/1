import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ThemeContext } from '@/contexts/themeContext';
import { useContext } from 'react';

interface SolarTermProps {
  term: {
    id: string;
    name: string;
    season: string;
    date: string;
    description: string;
    icon: string;
  };
}

export default function SolarTermCard({ term }: SolarTermProps) {
  const { theme } = useContext(ThemeContext);
  
  const getSeasonColor = (season: string) => {
    switch(season) {
      case 'spring': return 'bg-green-500';
      case 'summer': return 'bg-yellow-500';
      case 'autumn': return 'bg-orange-500';
      case 'winter': return 'bg-blue-500';
      default: return 'bg-blue-500';
    }
  };
  
  const getSeasonText = (season: string) => {
    switch(season) {
      case 'spring': return '春季';
      case 'summer': return '夏季';
      case 'autumn': return '秋季';
      case 'winter': return '冬季';
      default: return '未知';
    }
  };
  
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      transition={{ duration: 0.2 }}
      className={`rounded-xl overflow-hidden shadow-md border ${
        theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <i className={`fa-solid ${term.icon} text-xl sm:text-2xl mr-3 text-blue-500`}></i>
            <h3 className="text-lg sm:text-xl font-bold">{term.name}</h3>
          </div>
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getSeasonColor(term.season)} text-white`}>
            {getSeasonText(term.season)}
          </span>
        </div>
        
        <p className={`text-sm mb-3 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          日期: {term.date}
        </p>
        
        <p className={`mb-4 line-clamp-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
          {term.description}
        </p>
        
        <Link 
          to={`/solar-term/${term.id}`} 
          className={`inline-flex items-center text-sm font-medium px-2 py-1 rounded-md ${
            theme === 'dark' ? 'text-blue-400 hover:bg-blue-900/20' : 'text-blue-600 hover:bg-blue-100'
          } transition-colors`}
        >
          了解更多 <i className="fa-solid fa-arrow-right ml-1.5 text-xs"></i>
        </Link>
      </div>
    </motion.div>
  );
}