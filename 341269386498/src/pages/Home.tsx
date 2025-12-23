import { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SolarTermCard from '@/components/SolarTermCard';
import { solarTerms, getSolarTermsBySeason, getCurrentSolarTerm } from '@/data/solarTerms';
import { ThemeContext } from '@/contexts/themeContext';
// 检测是否是移动设备
const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export default function Home() {
  const { theme, activeSeason, setActiveSeason } = useContext(ThemeContext);
  const [searchTerm, setSearchTerm] = useState('');
  
  const currentTerm = getCurrentSolarTerm();
  const filteredTerms = searchTerm 
    ? solarTerms.filter(term => 
        term.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        term.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : (activeSeason ? getSolarTermsBySeason(activeSeason) : solarTerms);
  
  const seasons = [
    { id: 'spring', name: '春季', icon: 'fa-seedling', color: 'from-green-400 to-emerald-600' },
    { id: 'summer', name: '夏季', icon: 'fa-sun', color: 'from-yellow-400 to-orange-600' },
    { id: 'autumn', name: '秋季', icon: 'fa-leaf', color: 'from-amber-400 to-red-600' },
    { id: 'winter', name: '冬季', icon: 'fa-snowflake', color: 'from-blue-400 to-indigo-600' }
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'}`}>
      {/* 头部横幅 */}
      <motion.div 
        className={`rounded-2xl p-5 sm:p-6 mb-6 sm:mb-8 text-white bg-gradient-to-r from-blue-600 to-teal-500 shadow-lg`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">探索中国传统二十四节气</h1>
        <p className="text-base sm:text-lg opacity-90">了解节气知识，感受传统文化魅力</p>
      </motion.div>
      
      {/* 当前节气 */}
      <motion.div 
        className={`mb-8 rounded-2xl p-5 sm:p-6 shadow-lg border ${
          theme === 'dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <div className="flex items-center mb-4">
          <i className={`fa-solid ${currentTerm.icon} text-2xl mr-3 text-blue-500`}></i>
          <h2 className="text-xl sm:text-2xl font-bold">当前节气: {currentTerm.name}</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm sm:text-base">{currentTerm.description}</p>
        <Link 
          to={`/solar-term/${currentTerm.id}`} 
          className="inline-flex items-center text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
        >
          查看详情 <i className="fa-solid fa-arrow-right ml-2"></i>
        </Link>

        {/* 在移动设备上显示NFC提示 */}
         {isMobile() && (
           <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
             <p className="text-sm text-amber-800 dark:text-amber-300 flex items-center">
               <i className="fa-solid fa-nfc-symbol mr-2"></i>
               <span>使用右下角的NFC按钮扫描任意NFC标签，自动跳转到节气详情页面</span>
             </p>
           </div>
         )}
      </motion.div>
      
      {/* 搜索框 */}
      <div className="mb-6">
        <div className={`relative rounded-lg overflow-hidden ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
          <input
            type="text"
            placeholder="搜索节气..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full p-4 pl-12 focus:outline-none ${
              theme === 'dark' ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-gray-100 text-gray-800 placeholder-gray-500'
            }`}
          />
          <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>
      
      {/* 季节筛选 */}
      <div className="mb-6">
        <h3 className="text-lg sm:text-xl font-semibold mb-3">按季节浏览</h3>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button 
            onClick={() => setActiveSeason(null)}
            className={`px-4 py-2 rounded-full transition-all text-sm sm:text-base ${
              !activeSeason 
                ? 'bg-blue-500 text-white shadow-md' 
                : theme === 'dark' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'
            }`}
          >
            全部节气
          </button>
          
          {seasons.map(season => (
            <button 
              key={season.id}
              onClick={() => setActiveSeason(season.id)}
              className={`px-4 py-2 rounded-full transition-all flex items-center text-sm sm:text-base ${
                activeSeason === season.id 
                  ? `bg-gradient-to-r ${season.color} text-white shadow-md` 
                  : theme === 'dark' ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-700'
              }`}
            >
              <i className={`fa-solid ${season.icon} mr-2`}></i>
              {season.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* 节气卡片网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredTerms.map((term, index) => (
          <motion.div
            key={term.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <SolarTermCard term={term} />
          </motion.div>
        ))}
      </div>
      
      {filteredTerms.length === 0 && (
        <div className="text-center py-10 text-gray-500 dark:text-gray-400">
          <i className="fa-solid fa-search-minus text-4xl mb-3"></i>
          <p>没有找到匹配的节气</p>
        </div>
      )}
    </div>
  );
}