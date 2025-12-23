import { useContext } from 'react';
import { ThemeContext } from '@/contexts/themeContext';

export default function Footer() {
  const { theme } = useContext(ThemeContext);
  
  return (
    <footer className={`mt-8 py-6 ${
      theme === 'dark' ? 'bg-gray-900 border-t border-gray-800' : 'bg-white border-t border-gray-100'
    }`}>
      <div className="container mx-auto px-4 text-center">
        <p className={`mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
          <i className="fa-solid fa-calendar-check text-green-500 mr-2"></i>探索中国传统二十四节气
        </p>
        <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
          © {new Date().getFullYear()} 节气文化 - 传承中华优秀传统文化
        </p>
      </div>
    </footer>
  );
}