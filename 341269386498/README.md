# 节气文化 - 探索中国传统二十四节气

一个展示中国传统二十四节气文化的现代化React应用，提供节气详情、美食、诗词和美景介绍，并支持NFC标签扫描功能。

## 🚀 技术栈

- **前端框架**: React 18+
- **编程语言**: TypeScript
- **构建工具**: Vite
- **样式系统**: Tailwind CSS
- **路由**: React Router DOM
- **状态管理**: React Context API
- **动画效果**: Framer Motion
- **通知组件**: Sonner
- **图标**: Font Awesome

## 📥 下载项目代码

### 方法一：使用Git克隆（推荐）

1. 确保您的计算机已安装Git。如果没有安装，请先从[Git官网](https://git-scm.com/downloads)下载并安装。

2. 打开命令行工具（Windows: CMD或PowerShell；Mac/Linux: Terminal）。

3. 导航到您想要存储项目的目录：
   ```bash
   cd 您想要存储项目的路径
   ```

4. 克隆项目仓库：
   ```bash
   git clone https://github.com/用户名/项目仓库名.git
   ```
   
   （注：请将"用户名"和"项目仓库名"替换为实际的GitHub用户名和仓库名称）

5. 进入项目目录：
   ```bash
   cd 项目仓库名
   ```

### 方法二：直接下载ZIP文件

1. 访问项目的GitHub页面。

2. 点击页面右上角的"Code"按钮，然后选择"Download ZIP"。

3. 下载完成后，解压缩ZIP文件到您想要存储项目的位置。

4. 使用文件资源管理器导航到解压后的项目目录。

### 方法三：通过IDEA或VSCode直接克隆

1. 打开您的IDE（如VSCode、IntelliJ IDEA等）。

2. 选择"File" > "New" > "Project from Version Control"（或类似选项）。

3. 粘贴项目的Git仓库URL，然后点击"Clone"或"OK"。

4. 选择存储位置，等待克隆完成。

## 🔧 环境准备

1. 确保您的计算机已安装Node.js（推荐版本18或更高）。如果没有安装，请从[Node.js官网](https://nodejs.org/)下载并安装。

2. 安装包管理工具：
   - 项目推荐使用pnpm（已在package.json中配置）
   - 您也可以使用npm或yarn

   安装pnpm：
   ```bash
   npm install -g pnpm
   ```

## ⚙️ 安装依赖

在项目根目录下，打开命令行工具，运行以下命令安装项目依赖：

```bash
# 使用pnpm（推荐）
pnpm install

# 或使用npm
npm install

# 或使用yarn
yarn install
```

## ▶️ 运行项目

### 开发模式

在项目根目录下，运行以下命令启动开发服务器：

```bash
# 使用pnpm
pnpm dev

# 或使用npm
npm run dev

# 或使用yarn
yarn dev
```

开发服务器启动后，您可以在浏览器中访问 `http://localhost:3000` 查看应用。

### 生产构建

当您准备好部署项目时，可以运行以下命令构建生产版本：

```bash
# 使用pnpm
pnpm build

# 或使用npm
npm run build

# 或使用yarn
yarn build
```

构建完成后，生产文件将生成在`dist`目录中。

## 📱 NFC功能说明

本项目包含NFC标签扫描功能，允许用户通过扫描NFC标签快速访问节气信息。

### 使用条件

- 仅在支持Web NFC API的移动设备上可用
- 目前主要支持Android设备上的Chrome浏览器
- iOS设备暂不支持Web NFC功能

### 使用方法

1. 确保您的手机已开启NFC功能
2. 在移动设备上打开应用
3. 点击右下角的NFC图标按钮
4. 将NFC标签靠近手机背面的感应区域
5. 应用将自动识别标签并跳转到相应的节气页面

### NFC标签类型支持

应用可以识别大多数常见的NFC标签格式，包括：
- NDEF格式标签（标准格式）
- Mifare Classic标签
- Mifare Ultralight标签
- NTAG系列标签
- FeliCa标签（日本市场）
- ISO 15693标准标签

## 📁 项目结构

```
├── src/                  # 源代码目录
│   ├── components/       # React组件
│   ├── contexts/         # React Context
│   ├── data/             # 数据文件（如节气数据）
│   ├── hooks/            # 自定义React Hooks
│   ├── lib/              # 工具函数
│   ├── pages/            # 页面组件
│   ├── App.tsx           # 应用主组件
│   ├── index.css         # 全局样式
│   └── main.tsx          # 应用入口文件
├── index.html            # HTML入口文件
├── package.json          # 项目配置和依赖
├── tailwind.config.js    # Tailwind CSS配置
└── vite.config.ts        # Vite配置
```

## ✨ 功能特性

- 展示二十四节气的详细信息
- 按季节浏览节气
- 搜索节气
- 查看每个节气的美食、诗词和美景
- 支持亮色/暗色主题切换
- 响应式设计，适配不同设备
- NFC标签扫描功能（移动设备）

## 🚀 部署指南

项目已配置Netlify部署支持，您可以通过以下方式部署：

1. 推送到GitHub仓库
2. 在Netlify上连接您的仓库
3. 配置构建命令为 `pnpm build`
4. 配置发布目录为 `dist`
5. 点击部署按钮

或者，您也可以使用其他静态网站托管服务，如Vercel、GitHub Pages等。

## 📝 备注

- 项目使用了大量的模拟数据，实际部署时可以根据需要替换为真实数据
- NFC功能需要在支持Web NFC API的环境中运行
- 如果遇到任何问题，可以查看浏览器控制台的错误信息进行排查

## 📄 许可

MIT License