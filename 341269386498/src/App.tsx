import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import SolarTermDetail from "@/pages/SolarTermDetail";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { ThemeContext } from "@/contexts/themeContext";
import { useState } from "react";
import NFCScanButton from "@/components/NFCScanButton";

export default function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeSeason, setActiveSeason] = useState<string | null>(null);
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark, activeSeason, setActiveSeason }}>
      <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-b from-green-50 to-blue-50 text-gray-800'}`}>
        <Navbar />
        <main className="container mx-auto px-4 py-6 sm:py-8 max-w-7xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solar-term/:id" element={<SolarTermDetail />} />
            {/* 捕获所有其他路由并重定向到首页 */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        {/* 移动设备上显示NFC扫描按钮 */}
        <NFCScanButton />
      </div>
    </ThemeContext.Provider>
  );
}
