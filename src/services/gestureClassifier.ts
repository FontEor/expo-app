import { HandLandmarks, GestureResult, SignLanguageType } from '../types';
import { extractHandFeatures } from '../utils/helpers';

// 简单手势映射表（示例数据）
const CSL_GESTURE_MAP: Record<string, string> = {
  'thumbs_up': '你好',
  'thumbs_down': '不好',
  'peace': '和平',
  'ok': '好的',
  'fist': '拳头',
  'open_palm': '手掌张开',
  'pointing': '指示',
  'wave': '再见',
};

const ASL_GESTURE_MAP: Record<string, string> = {
  'thumbs_up': 'good',
  'thumbs_down': 'bad',
  'peace': 'peace',
  'ok': 'okay',
  'fist': 'fist',
  'open_palm': 'stop',
  'pointing': 'point',
  'wave': 'hello',
};

// 手势特征模式（简化版）
const GESTURE_PATTERNS: Record<string, (features: number[]) => boolean> = {
  thumbs_up: (features) => {
    // 拇指伸展，其他手指弯曲
    return features[63] === 0 && features[64] === 1 && features[65] === 1 && features[66] === 1 && features[67] === 1;
  },
  thumbs_down: (features) => {
    // 类似 thumbs_up 但方向不同（需要额外检测）
    return false; // 需要方向信息
  },
  peace: (features) => {
    // 食指和中指伸展，其他弯曲
    return features[64] === 0 && features[65] === 0 && features[66] === 1 && features[67] === 1;
  },
  ok: (features) => {
    // 拇指和食指尖端接触
    const thumbTipIndex = features[69]; // 拇指-食指距离特征
    return thumbTipIndex < 0.1;
  },
  fist: (features) => {
    // 所有手指弯曲
    return features[64] === 1 && features[65] === 1 && features[66] === 1 && features[67] === 1 && features[68] === 1;
  },
  open_palm: (features) => {
    // 所有手指伸展
    return features[64] === 0 && features[65] === 0 && features[66] === 0 && features[67] === 0 && features[68] === 0;
  },
};

export interface GestureClassifierConfig {
  signLanguageType: SignLanguageType;
  confidenceThreshold: number;
  smoothingWindow: number;
}

type GestureClassifierCallback = (result: GestureResult) => void;

class GestureClassifierService {
  private config: GestureClassifierConfig;
  private gestureHistory: GestureResult[] = [];
  private onGestureCallback: GestureClassifierCallback | null = null;
  private model: unknown = null;

  constructor(config: Partial<GestureClassifierConfig> = {}) {
    this.config = {
      signLanguageType: 'CSL',
      confidenceThreshold: 0.7,
      smoothingWindow: 5,
      ...config,
    };
  }

  /**
   * 初始化分类器
   */
  async initialize(): Promise<boolean> {
    try {
      // 在实际应用中，这里会加载预训练的 TensorFlow.js 模型
      // 或初始化其他机器学习框架
      console.log('Initializing gesture classifier...');
      console.log('Sign language type:', this.config.signLanguageType);

      this.model = { loaded: true };
      return true;
    } catch (error) {
      console.error('Failed to initialize gesture classifier:', error);
      return false;
    }
  }

  /**
   * 设置手势识别回调
   */
  onGesture(callback: GestureClassifierCallback): void {
    this.onGestureCallback = callback;
  }

  /**
   * 设置手语类型
   */
  setSignLanguageType(type: SignLanguageType): void {
    this.config.signLanguageType = type;
  }

  /**
   * 分类手势
   */
  async classify(landmarks: HandLandmarks[]): Promise<GestureResult | null> {
    if (!this.model) {
      throw new Error('Gesture classifier not initialized');
    }

    if (landmarks.length === 0) {
      return null;
    }

    // 处理每个检测到的手
    const results: GestureResult[] = [];

    for (const hand of landmarks) {
      const features = extractHandFeatures(hand.landmarks);
      const result = this.classifyFeatures(features);
      if (result) {
        results.push(result);
      }
    }

    // 返回置信度最高的结果
    if (results.length === 0) {
      return null;
    }

    const bestResult = results.reduce((best, current) =>
      current.confidence > best.confidence ? current : best
    );

    // 平滑处理
    this.addToHistory(bestResult);
    const smoothedResult = this.applySmoothing();

    if (this.onGestureCallback && smoothedResult) {
      this.onGestureCallback(smoothedResult);
    }

    return smoothedResult;
  }

  /**
   * 分类特征向量
   */
  private classifyFeatures(features: number[]): GestureResult | null {
    // 使用简单的规则匹配（实际应用中应使用 ML 模型）
    for (const [gestureName, patternFn] of Object.entries(GESTURE_PATTERNS)) {
      try {
        if (patternFn(features)) {
          const gestureMap = this.config.signLanguageType === 'CSL' ? CSL_GESTURE_MAP : ASL_GESTURE_MAP;
          const text = gestureMap[gestureName] || gestureName;

          return {
            gesture: text,
            confidence: 0.85, // 模拟置信度
            timestamp: Date.now(),
          };
        }
      } catch {
        continue;
      }
    }

    return null;
  }

  /**
   * 添加到历史记录
   */
  private addToHistory(result: GestureResult): void {
    this.gestureHistory.push(result);
    if (this.gestureHistory.length > this.config.smoothingWindow) {
      this.gestureHistory.shift();
    }
  }

  /**
   * 应用平滑处理
   */
  private applySmoothing(): GestureResult | null {
    if (this.gestureHistory.length === 0) {
      return null;
    }

    // 简单的多数投票
    const gestureCounts: Record<string, number> = {};
    let totalConfidence = 0;

    for (const result of this.gestureHistory) {
      gestureCounts[result.gesture] = (gestureCounts[result.gesture] || 0) + 1;
      totalConfidence += result.confidence;
    }

    // 找到最常见的手势
    let mostCommon = '';
    let maxCount = 0;

    for (const [gesture, count] of Object.entries(gestureCounts)) {
      if (count > maxCount) {
        maxCount = count;
        mostCommon = gesture;
      }
    }

    // 只有在大多数帧检测到相同手势时才返回
    if (maxCount >= Math.ceil(this.gestureHistory.length * 0.6)) {
      return {
        gesture: mostCommon,
        confidence: totalConfidence / this.gestureHistory.length,
        timestamp: Date.now(),
      };
    }

    return null;
  }

  /**
   * 重置历史记录
   */
  resetHistory(): void {
    this.gestureHistory = [];
  }

  /**
   * 释放资源
   */
  dispose(): void {
    this.model = null;
    this.gestureHistory = [];
    this.onGestureCallback = null;
  }
}

export default GestureClassifierService;