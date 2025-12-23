import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from 'sonner';
import App from "./App.tsx";
import "./index.css";

// 添加错误处理，确保应用能正常渲染
try {
  const rootElement = document.getElementById("root");
  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
      <StrictMode>
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<App />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </StrictMode>
    );
  } else {
    console.error("Root element not found");
    // 如果根元素不存在，显示错误信息
    document.body.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; text-align: center; background-color: #f8fafc; color: #1e293b;">
        <h1 style="color: #ef4444; font-size: 2rem; margin-bottom: 1rem;">加载失败</h1>
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">无法找到应用根元素，请检查HTML结构</p>
      </div>
    `;
  }
} catch (error) {
  console.error("应用初始化失败:", error);
  // 渲染备用内容
  document.body.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; text-align: center; background-color: #f8fafc; color: #1e293b;">
      <h1 style="color: #ef4444; font-size: 2rem; margin-bottom: 1rem;">应用加载失败</h1>
      <p style="font-size: 1.1rem; margin-bottom: 2rem;">请刷新页面或稍后再试</p>
      <button onclick="location.reload()" style="padding: 10px 20px; background-color: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer;">
        刷新页面
      </button>
    </div>
  `;
}
