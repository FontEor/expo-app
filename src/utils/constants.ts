import { SignLanguageType } from '../types';

// MediaPipe 手部关键点索引
export const HAND_LANDMARKS = {
  WRIST: 0,
  THUMB_CMC: 1,
  THUMB_MCP: 2,
  THUMB_IP: 3,
  THUMB_TIP: 4,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  INDEX_DIP: 7,
  INDEX_TIP: 8,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  MIDDLE_DIP: 11,
  MIDDLE_TIP: 12,
  RING_MCP: 13,
  RING_PIP: 14,
  RING_DIP: 15,
  RING_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_DIP: 19,
  PINKY_TIP: 20,
} as const;

// 手指名称映射
export const FINGER_NAMES = ['thumb', 'index', 'middle', 'ring', 'pinky'] as const;

// 每个手指的关键点索引
export const FINGER_LANDMARKS = {
  thumb: [HAND_LANDMARKS.THUMB_CMC, HAND_LANDMARKS.THUMB_MCP, HAND_LANDMARKS.THUMB_IP, HAND_LANDMARKS.THUMB_TIP],
  index: [HAND_LANDMARKS.INDEX_MCP, HAND_LANDMARKS.INDEX_PIP, HAND_LANDMARKS.INDEX_DIP, HAND_LANDMARKS.INDEX_TIP],
  middle: [HAND_LANDMARKS.MIDDLE_MCP, HAND_LANDMARKS.MIDDLE_PIP, HAND_LANDMARKS.MIDDLE_DIP, HAND_LANDMARKS.MIDDLE_TIP],
  ring: [HAND_LANDMARKS.RING_MCP, HAND_LANDMARKS.RING_PIP, HAND_LANDMARKS.RING_DIP, HAND_LANDMARKS.RING_TIP],
  pinky: [HAND_LANDMARKS.PINKY_MCP, HAND_LANDMARKS.PINKY_PIP, HAND_LANDMARKS.PINKY_DIP, HAND_LANDMARKS.PINKY_TIP],
} as const;

// 手语类型配置
export const SIGN_LANGUAGE_CONFIG: Record<SignLanguageType, { name: string; code: string }> = {
  CSL: { name: '中国手语', code: 'zh-CN' },
  ASL: { name: 'American Sign Language', code: 'en-US' },
};

// 默认配置
export const DEFAULT_CONFIG = {
  handDetection: {
    maxNumHands: 2,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.5,
  },
  speech: {
    rate: 1.0,
    pitch: 1.0,
    volume: 1.0,
  },
  animation: {
    defaultDuration: 1000,
    transitionDuration: 200,
  },
};

// 颜色主题
export const COLORS = {
  primary: '#4A90E2',
  secondary: '#7B68EE',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  background: '#F5F5F5',
  card: '#FFFFFF',
  text: '#333333',
  textSecondary: '#666666',
  border: '#E0E0E0',
};