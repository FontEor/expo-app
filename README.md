# 手语翻译 App (Sign Language Translator)

一款支持双向沟通的移动端手语翻译应用，使用 React Native + Expo 开发。

## 功能特性

### 手语 → 语音 (Sign to Voice)
- 使用摄像头实时捕捉手语动作
- 基于 MediaPipe Hands 进行手部关键点检测
- 支持中国手语 (CSL) 和美国手语 (ASL)
- 实时转换为语音播放

### 语音 → 手语 (Voice to Sign)
- 使用麦克风进行语音识别
- 实时生成 3D 手语动画
- 支持中英文语音输入
- 3D 虚拟人物展示手语动作

## 技术栈

| 功能模块 | 技术方案 |
|---------|---------|
| 框架 | React Native + Expo |
| 手势识别 | MediaPipe Hands |
| 语音识别 | iOS Speech Framework / Google Speech API |
| 语音合成 | expo-speech |
| 3D动画 | Three.js / @react-three/fiber |
| 导航 | @react-navigation/native |
| 状态管理 | React Context + useReducer |
| 动画 | react-native-reanimated |

## 项目结构

```
sign-language-translator/
├── App.tsx                    # 应用入口
├── app.json                   # Expo 配置
├── babel.config.js            # Babel 配置
├── src/
│   ├── screens/               # 页面组件
│   │   ├── HomeScreen.tsx
│   │   ├── SignToVoiceScreen.tsx
│   │   └── VoiceToSignScreen.tsx
│   ├── components/            # 通用组件
│   │   ├── CameraView.tsx
│   │   ├── Avatar3D.tsx
│   │   ├── SignLanguageSelector.tsx
│   │   └── ControlBar.tsx
│   ├── services/              # 服务层
│   │   ├── handDetection.ts
│   │   ├── gestureClassifier.ts
│   │   ├── speechRecognition.ts
│   │   ├── speechSynthesis.ts
│   │   └── signAnimationGenerator.ts
│   ├── context/               # 状态管理
│   │   └── AppContext.tsx
│   ├── types/                 # TypeScript 类型定义
│   │   └── index.ts
│   ├── utils/                 # 工具函数
│   │   ├── constants.ts
│   │   └── helpers.ts
│   └── data/                  # 数据文件
│       ├── csl_animations.json
│       ├── asl_animations.json
│       └── gesture_to_text.json
└── assets/                    # 静态资源
```

## 安装与运行

### 环境要求
- Node.js 18+
- npm 或 yarn
- Expo CLI
- iOS 模拟器或真机（iOS 开发）
- Android 模拟器或真机（Android 开发）

### 安装依赖

```bash
npm install
```

### 运行应用

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 使用说明

1. 打开应用后，首先选择手语类型（中国手语 CSL 或美国手语 ASL）
2. 选择功能模式：
   - **手语转语音**：点击进入后，将手部对准摄像头，应用会实时识别手语动作并转换为语音
   - **语音转手语**：点击进入后，对着麦克风说话，应用会生成对应的 3D 手语动画

## 开发说明

### 手部检测服务
`handDetection.ts` 提供了基于 MediaPipe Hands 的手部关键点检测功能。实际使用时需要配置相应的原生模块或使用 TensorFlow.js。

### 手势分类服务
`gestureClassifier.ts` 负责将检测到的手部关键点分类为具体的手势。支持自定义手势模型和 CSL/ASL 两种手语体系。

### 动画生成服务
`signAnimationGenerator.ts` 负责将文本转换为一序列手语动画，并驱动 3D 虚拟人物进行展示。

## 许可证

MIT License