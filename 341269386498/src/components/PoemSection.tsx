import { motion } from 'framer-motion';
import { useContext } from 'react';
import { ThemeContext } from '@/contexts/themeContext';

interface Poem {
  title: string;
  author: string;
  content: string;
}

interface PoemSectionProps {
  poems: Poem[];
}

export default function PoemSection({ poems }: PoemSectionProps) {
  const { theme } = useContext(ThemeContext);
  
  return (
    <div className={`rounded-xl p-5 shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center mb-5">
        <i className="fa-solid fa-book text-xl sm:text-2xl mr-3 text-purple-500"></i>
        <h2 className="text-xl sm:text-2xl font-bold">节气诗词</h2>
      </div>
      
      <div className="space-y-4 sm:space-y-6">
        {poems.map((poem, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className={`p-4 sm:p-5 rounded-lg border ${
              theme === 'dark' ? 'border-gray-700 bg-gray-850' : 'border-gray-100 bg-gray-50'
            }`}
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-1">{poem.title}</h3>
            <p className={`text-sm mb-3 sm:mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
              作者: {poem.author}
            </p>
            <div className={`text-base sm:text-lg leading-relaxed whitespace-pre-line ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              {poem.content}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}