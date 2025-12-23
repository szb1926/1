import { useState } from 'react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { solarTerms, getCurrentSolarTerm } from '@/data/solarTerms';

// 检测是否是移动设备
const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

export default function NFCScanButton() {
  const [isScanning, setIsScanning] = useState(false);
  const navigate = useNavigate();

  // 处理NFC扫描
  const handleNFCScan = async () => {
    // 检查浏览器是否支持Web NFC API
    if (!('NDEFReader' in window)) {
      toast.error('您的浏览器不支持NFC功能，请使用支持NFC的浏览器');
      return;
    }

    setIsScanning(true);
    toast.info('请将NFC标签靠近设备背面感应区域');

    try {
      const reader = new window.NDEFReader();
      
      // 开始扫描
      await reader.scan();
      
      // 监听NFC读取事件
      reader.onreading = (event) => {
        const message = event.message;
        
        // 遍历所有记录
        for (const record of message.records) {
          // 检查记录是否为文本类型
          if (record.recordType === 'text') {
            // 解码文本数据
            const decoder = new TextDecoder(record.encoding || 'utf-8');
            const text = decoder.decode(record.data);
            
            // 处理读取到的数据
            handleNFCData(text.trim());
          } else {
            // 如果不是文本类型，跳转到当前节气页面
            toast.info('NFC标签格式不支持，跳转到当前节气页面');
            const currentTerm = getCurrentSolarTerm();
            navigate(`/solar-term/${currentTerm.id}`);
          }
        }
      };
      
      // 处理读取错误
      reader.onreadingerror = () => {
        toast.error('读取NFC标签时发生错误，请重试');
        setIsScanning(false);
      };

      // 5秒后自动停止扫描
      setTimeout(() => {
        if (isScanning) {
          setIsScanning(false);
          toast.info('NFC扫描已自动停止');
        }
      }, 30000); // 30秒超时

    } catch (error) {
      console.error('NFC初始化失败:', error);
      toast.error('NFC扫描启动失败，请重试');
      setIsScanning(false);
    }
  };

  // 处理NFC数据
  const handleNFCData = (data: string) => {
    setIsScanning(false);
    
    // 显示读取成功提示
    toast.success(`成功读取NFC标签: ${data}`);
    
    // 检查读取到的ID是否是有效的节气ID
    const isValidTermId = solarTerms.some(term => term.id === data);
    
    // 如果是有效的节气ID，直接跳转
    if (isValidTermId) {
      navigate(`/solar-term/${data}`);
    } 
    // 否则跳转到当前节气页面
    else {
      toast.info(`标签内容不是有效的节气ID，跳转到当前节气页面`);
      const currentTerm = getCurrentSolarTerm();
      navigate(`/solar-term/${currentTerm.id}`);
    }
  };

  // 只有在移动设备上显示此组件
  if (!isMobile()) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* NFC扫描按钮 */}
      <button
        onClick={handleNFCScan}
        disabled={isScanning}
        className={`group relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isScanning 
            ? 'bg-blue-600 animate-pulse' 
            : 'bg-blue-500 hover:bg-blue-600'
        }`}
        aria-label="扫描NFC标签"
      >
        <i className={`fa-solid fa-nfc-symbol text-white text-2xl transform transition-transform duration-300 ${
          isScanning ? 'animate-spin' : 'group-hover:scale-110'
        }`}></i>
        
        {/* 提示文本 */}
        <span className="absolute -top-10 right-0 whitespace-nowrap bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          扫描节气NFC标签
        </span>
      </button>

      {/* NFC使用指南模态框按钮 */}
      <div className="fixed bottom-6 left-6">
        <button
          onClick={() => {
            document.getElementById('nfc-guide-modal')?.classList.remove('hidden');
          }}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-500 text-white shadow-lg hover:bg-amber-600 transition-colors"
          aria-label="查看NFC使用指南"
        >
          <i className="fa-solid fa-question text-lg"></i>
        </button>
      </div>

      {/* NFC使用指南模态框 */}
      <div id="nfc-guide-modal" className="hidden fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">NFC标签使用指南</h3>
              <button
                onClick={() => {
                  document.getElementById('nfc-guide-modal')?.classList.add('hidden');
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                aria-label="关闭"
              >
                <i className="fa-solid fa-times text-xl"></i>
              </button>
            </div>
            
              <div className="space-y-4 text-gray-700 dark:text-gray-300">
                 <div>
                   <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">NFC识别机制说明</h4>
                   <p className="mb-3">本应用的NFC功能支持两种工作模式：</p>
                   <ul className="list-disc list-inside space-y-2 pl-2">
                     <li><span className="font-medium">特定节气标签识别</span>：如果NFC标签中写入了有效的节气ID，应用会直接跳转到对应节气页面</li>
                     <li><span className="font-medium">通用标签识别</span>：如果扫描的是普通NFC标签（未写入特定节气ID），应用会自动跳转到当前日期对应的节气页面</li>
                   </ul>
                   
                   <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                     <p className="text-sm">
                       <strong>普通NFC标签类型包括：</strong>
                     </p>
                     <ul className="list-disc list-inside space-y-1 mt-2 text-sm">
                       <li>NDEF格式标签（最常见的标准格式标签）</li>
                       <li>Mifare Classic标签（经典非接触式智能卡）</li>
                       <li>Mifare Ultralight标签（轻量版Mifare标签）</li>
                       <li>NTAG系列标签（适合智能手机交互的NFC标签）</li>
                       <li>FeliCa标签（主要在日本市场使用的标签类型）</li>
                       <li>ISO 15693标准标签（高频RFID标准兼容标签）</li>
                     </ul>
                     <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                       本应用可以识别大多数常见的NFC标签格式，无需特殊设置即可使用。
                     </p>
                   </div>
                 </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">如何创建可识别的节气NFC标签</h4>
                  <ol className="list-decimal list-inside space-y-2 pl-2">
                    <li>使用NFC标签写入工具（如手机自带的NFC写入功能或第三方APP）</li>
                    <li>选择"写入文本"功能</li>
                    <li>在文本框中输入节气的ID（例如：立春输入"lichun"，雨水输入"yushui"等）</li>
                    <li>将NFC标签靠近手机背面，完成写入</li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">如何创建跳转到当前节气页面的NFC标签</h4>
                  <p className="mb-2">要创建一个能自动跳转到当前节气介绍页面的NFC标签，您有以下几种方法：</p>
                  <ol className="list-decimal list-inside space-y-2 pl-2">
                    <li>使用NFC标签写入工具，选择"写入文本"功能</li>
                    <li>在文本框中输入任意非节气ID的内容（例如："current"、"today"或任何您喜欢的文本）</li>
                    <li>或者<span className="font-medium">不写入任何特定内容</span>，保持标签为空白状态</li>
                    <li>将NFC标签靠近手机背面，完成写入</li>
                  </ol>
                  
                  <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                    <p className="text-sm text-amber-800 dark:text-amber-300">
                      <i className="fa-solid fa-lightbulb mr-2"></i>
                      <strong>提示：</strong> 当应用识别到非节气ID的内容或空白标签时，会自动跳转到当前日期对应的节气页面。这意味着同一个标签在不同时间扫描，可能会跳转到不同的节气页面。
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-gray-800 dark:text-white">如何使用本应用的NFC功能</h4>
                  <ol className="list-decimal list-inside space-y-2 pl-2">
                    <li>确保您的手机已开启NFC功能</li>
                    <li>点击右下角的NFC扫描按钮</li>
                    <li>将NFC标签靠近手机背面的感应区域</li>
                    <li>应用将自动识别标签并跳转到相应的节气页面</li>
                  </ol>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                  <p className="text-sm flex items-start">
                    <i className="fa-solid fa-info-circle text-blue-500 mt-0.5 mr-2"></i>
                    <span>
                      支持的节气ID包括：lichun、yushui、jingzhe、chunfen、qingming、guyu、lixia、xiaoman、mangzhong、xiazhi、xiaoshu、dashu、liqiu、chushu、bailu、qiufen、hanlu、shuangjiang、lidong、xiaoxue、daxue、dongzhi、xiaohan、dahan。
                      <br/><br/>
                      <strong>注意：</strong> 此功能需要在支持Web NFC API的手机和浏览器（如Android上的Chrome）上使用。iOS设备目前暂不支持Web NFC功能。
                    </span>
                  </p>
                </div>
              </div>
            
            <button
              onClick={() => {
                document.getElementById('nfc-guide-modal')?.classList.add('hidden');
              }}
              className="mt-6 w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              我知道了
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}