// 手语类型
export type SignLanguageType = 'CSL' | 'ASL';

// 手部关键点（MediaPipe 21个关键点）
export interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

export interface HandLandmarks {
  landmarks: HandLandmark[];
  handedness: 'Left' | 'Right';
}

// 手势识别结果
export interface GestureResult {
  gesture: string;
  confidence: number;
  timestamp: number;
}

// 手语句子识别结果
export interface SignSentence {
  text: string;
  gestures: GestureResult[];
  startTime: number;
  endTime: number;
}

// 语音识别结果
export interface SpeechRecognitionResult {
  text: string;
  isFinal: boolean;
  confidence: number;
}

// 手语动画数据
export interface SignAnimation {
  id: string;
  word: string;
  duration: number;
  keyframes: AnimationKeyframe[];
}

// 手指位置类型 - 每个手指有多个关节点
type FingerPositions = [number, number, number][];

// 手部位置类型
interface HandPositions {
  wrist: [number, number, number];
  thumb: FingerPositions;
  index: FingerPositions;
  middle: FingerPositions;
  ring: FingerPositions;
  pinky: FingerPositions;
}

export interface AnimationKeyframe {
  time: number;
  hand: 'left' | 'right' | 'both';
  positions: HandPositions;
}

// 3D人物模型状态
export interface AvatarState {
  leftHand: HandPose;
  rightHand: HandPose;
  bodyRotation: [number, number, number];
  headRotation: [number, number, number];
}

export interface HandPose {
  wrist: [number, number, number];
  thumb: [number, number, number][];
  index: [number, number, number][];
  middle: [number, number, number][];
  ring: [number, number, number][];
  pinky: [number, number, number][];
}

// 应用状态
export interface AppState {
  signLanguageType: SignLanguageType;
  isListening: boolean;
  isDetecting: boolean;
  currentMode: 'sign-to-voice' | 'voice-to-sign';
  recognizedText: string;
  isSpeaking: boolean;
}

// 导航类型
export type RootStackParamList = {
  Home: undefined;
  SignToVoice: undefined;
  VoiceToSign: undefined;
  Settings: undefined;
};