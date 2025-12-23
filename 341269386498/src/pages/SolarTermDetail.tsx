import { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { getSolarTermById } from '@/data/solarTerms';
import { ThemeContext } from '@/contexts/themeContext';
import FoodSection from '@/components/FoodSection';
import PoemSection from '@/components/PoemSection';
import ScenerySection from '@/components/ScenerySection';

export default function SolarTermDetail() {
  const { id } = useParams<{ id: string }>();
  const { theme } = useContext(ThemeContext);
  const [solarTerm, setSolarTerm] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const term = getSolarTermById(id || '');
    setSolarTerm(term);
    setLoading(false);
  }, [id]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }
  
  if (!solarTerm) {
    return (
      <div className="text-center py-20">
        <i className="fa-solid fa-exclamation-circle text-4xl text-red-500 mb-4"></i>
        <h2 className="text-2xl font-bold mb-2">未找到节气信息</h2>
        <p className="text-gray-500 mb-6">请检查您访问的URL是否正确</p>
        <Link to="/" className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
          <i className="fa-solid fa-arrow-left mr-2"></i> 返回首页
        </Link>
      </div>
    );
  }
  
  const getSeasonColor = (season: string) => {
    switch(season) {
      case 'spring': return 'from-green-400 to-emerald-600';
      case 'summer': return 'from-yellow-400 to-orange-600';
      case 'autumn': return 'from-amber-400 to-red-600';
      case 'winter': return 'from-blue-400 to-indigo-600';
      default: return 'from-blue-400 to-teal-500';
    }
  };
  
  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'}`}>
      {/* 顶部导航 */}
      <div className="mb-6">
        <Link to="/" className={`inline-flex items-center py-3 px-4 rounded-lg ${
          theme === 'dark' ? 'text-blue-400 hover:bg-gray-800' : 'text-blue-600 hover:bg-gray-100'
        }`}>
          <i className="fa-solid fa-arrow-left mr-2"></i> 返回节气列表
        </Link>
      </div>
      
      {/* 节气头部 */}
      <motion.div 
        className={`rounded-2xl overflow-hidden shadow-lg mb-6 sm:mb-8`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className={`p-6 bg-gradient-to-r ${getSeasonColor(solarTerm.season)} text-white`}>
          <div className="flex items-center mb-4">
            <i className={`fa-solid ${solarTerm.icon} text-3xl sm:text-4xl mr-3 sm:mr-4`}></i>
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold">{solarTerm.name}</h1>
              <p className="text-base sm:text-lg opacity-90">日期: {solarTerm.date}</p>
            </div>
          </div>
        </div>
        
        <div className={`p-5 sm:p-6 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
          <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">节气介绍</h2>
          <p className={`text-base sm:text-lg leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
            {solarTerm.description}
          </p>
        </div>
      </motion.div>
      
      {/* 食物部分 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <FoodSection foods={solarTerm.foods} />
      </motion.section>
      
      {/* 诗句部分 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-6 sm:mt-10"
      >
        <PoemSection poems={solarTerm.poems} />
      </motion.section>
      
      {/* 美景部分 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-6 sm:mt-10"
      >
        <ScenerySection sceneries={solarTerm.sceneries} />
      </motion.section>
    </div>
  );
}