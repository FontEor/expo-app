import { HandLandmark, HandPose } from '../types';
import { HAND_LANDMARKS, FINGER_LANDMARKS } from './constants';

/**
 * 计算两点之间的欧几里得距离
 */
export function calculateDistance(point1: HandLandmark, point2: HandLandmark): number {
  return Math.sqrt(
    Math.pow(point1.x - point2.x, 2) +
    Math.pow(point1.y - point2.y, 2) +
    Math.pow(point1.z - point2.z, 2)
  );
}

/**
 * 计算角度（三点形成的角度）
 */
export function calculateAngle(
  p1: HandLandmark,
  p2: HandLandmark,
  p3: HandLandmark
): number {
  const v1 = {
    x: p1.x - p2.x,
    y: p1.y - p2.y,
    z: p1.z - p2.z,
  };
  const v2 = {
    x: p3.x - p2.x,
    y: p3.y - p2.y,
    z: p3.z - p2.z,
  };

  const dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
  const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y + v1.z * v1.z);
  const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y + v2.z * v2.z);

  const cosAngle = dot / (mag1 * mag2);
  return Math.acos(Math.max(-1, Math.min(1, cosAngle))) * (180 / Math.PI);
}

/**
 * 判断手指是否弯曲
 */
export function isFingerCurled(landmarks: HandLandmark[], fingerName: keyof typeof FINGER_LANDMARKS): boolean {
  const fingerIndices = FINGER_LANDMARKS[fingerName];
  const mcP = landmarks[fingerIndices[0]];
  const pip = landmarks[fingerIndices[1]];
  const tip = landmarks[fingerIndices[3]];

  const angle = calculateAngle(mcP, pip, tip);
  return angle < 150;
}

/**
 * 判断手指是否伸展
 */
export function isFingerExtended(landmarks: HandLandmark[], fingerName: keyof typeof FINGER_LANDMARKS): boolean {
  return !isFingerCurled(landmarks, fingerName);
}

/**
 * 将手部关键点转换为手部姿态数据
 */
export function landmarksToHandPose(landmarks: HandLandmark[]): HandPose {
  const wrist: [number, number, number] = [landmarks[0].x, landmarks[0].y, landmarks[0].z];

  const fingerNames = ['thumb', 'index', 'middle', 'ring', 'pinky'] as const;
  const handPose: HandPose = {
    wrist,
    thumb: [],
    index: [],
    middle: [],
    ring: [],
    pinky: [],
  };

  fingerNames.forEach((finger) => {
    const indices = FINGER_LANDMARKS[finger];
    handPose[finger] = indices.slice(1).map((i) => [
      landmarks[i].x,
      landmarks[i].y,
      landmarks[i].z,
    ]) as [number, number, number][];
  });

  return handPose;
}

/**
 * 归一化手部关键点（相对于手腕）
 */
export function normalizeLandmarks(landmarks: HandLandmark[]): HandLandmark[] {
  const wrist = landmarks[0];
  return landmarks.map((point) => ({
    x: point.x - wrist.x,
    y: point.y - wrist.y,
    z: point.z - wrist.z,
  }));
}

/**
 * 提取手部特征向量（用于机器学习模型）
 */
export function extractHandFeatures(landmarks: HandLandmark[]): number[] {
  const normalized = normalizeLandmarks(landmarks);
  const features: number[] = [];

  // 添加所有归一化坐标
  normalized.forEach((point) => {
    features.push(point.x, point.y, point.z);
  });

  // 添加手指弯曲状态
  const fingerNames = ['thumb', 'index', 'middle', 'ring', 'pinky'] as const;
  fingerNames.forEach((finger) => {
    features.push(isFingerCurled(landmarks, finger) ? 1 : 0);
  });

  // 添加距离特征
  const fingerTips = [
    HAND_LANDMARKS.THUMB_TIP,
    HAND_LANDMARKS.INDEX_TIP,
    HAND_LANDMARKS.MIDDLE_TIP,
    HAND_LANDMARKS.RING_TIP,
    HAND_LANDMARKS.PINKY_TIP,
  ];

  for (let i = 0; i < fingerTips.length; i++) {
    for (let j = i + 1; j < fingerTips.length; j++) {
      features.push(calculateDistance(landmarks[fingerTips[i]], landmarks[fingerTips[j]]));
    }
  }

  return features;
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * 节流函数
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * 格式化时间显示
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}