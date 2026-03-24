import { SignLanguageType, SignAnimation, AnimationKeyframe, HandPose } from '../types';
import { DEFAULT_CONFIG } from '../utils/constants';

// 示例手语动画数据
const CSL_ANIMATIONS: Record<string, SignAnimation> = {
  '你好': {
    id: 'hello_csl',
    word: '你好',
    duration: 1500,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
          index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
          middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
          ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
          pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
        },
      },
      {
        time: 750,
        hand: 'right',
        positions: {
          wrist: [0, 0.1, 0],
          thumb: [[0.1, 0.1, 0], [0.15, 0.12, 0], [0.2, 0.14, 0]],
          index: [[0.1, 0.2, 0], [0.1, 0.25, 0], [0.1, 0.3, 0]],
          middle: [[0, 0.2, 0], [0, 0.25, 0], [0, 0.3, 0]],
          ring: [[-0.1, 0.2, 0], [-0.1, 0.25, 0], [-0.1, 0.3, 0]],
          pinky: [[-0.2, 0.2, 0], [-0.2, 0.25, 0], [-0.2, 0.3, 0]],
        },
      },
      {
        time: 1500,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
          index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
          middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
          ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
          pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
        },
      },
    ],
  },
  '谢谢': {
    id: 'thank_you_csl',
    word: '谢谢',
    duration: 2000,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0.1, 0, 0],
          thumb: [[0.05, 0, 0], [0.08, 0.02, 0], [0.1, 0.04, 0]],
          index: [[0.05, 0.08, 0], [0.05, 0.12, 0], [0.05, 0.16, 0]],
          middle: [[0, 0.08, 0], [0, 0.12, 0], [0, 0.16, 0]],
          ring: [[-0.05, 0.08, 0], [-0.05, 0.12, 0], [-0.05, 0.16, 0]],
          pinky: [[-0.1, 0.08, 0], [-0.1, 0.12, 0], [-0.1, 0.16, 0]],
        },
      },
      {
        time: 1000,
        hand: 'right',
        positions: {
          wrist: [-0.1, 0.1, 0],
          thumb: [[-0.05, 0.1, 0], [-0.02, 0.12, 0], [0, 0.14, 0]],
          index: [[-0.05, 0.18, 0], [-0.05, 0.22, 0], [-0.05, 0.26, 0]],
          middle: [[-0.1, 0.18, 0], [-0.1, 0.22, 0], [-0.1, 0.26, 0]],
          ring: [[-0.15, 0.18, 0], [-0.15, 0.22, 0], [-0.15, 0.26, 0]],
          pinky: [[-0.2, 0.18, 0], [-0.2, 0.22, 0], [-0.2, 0.26, 0]],
        },
      },
      {
        time: 2000,
        hand: 'right',
        positions: {
          wrist: [-0.1, 0.1, 0],
          thumb: [[-0.05, 0.1, 0], [-0.02, 0.12, 0], [0, 0.14, 0]],
          index: [[-0.05, 0.18, 0], [-0.05, 0.22, 0], [-0.05, 0.26, 0]],
          middle: [[-0.1, 0.18, 0], [-0.1, 0.22, 0], [-0.1, 0.26, 0]],
          ring: [[-0.15, 0.18, 0], [-0.15, 0.22, 0], [-0.15, 0.26, 0]],
          pinky: [[-0.2, 0.18, 0], [-0.2, 0.22, 0], [-0.2, 0.26, 0]],
        },
      },
    ],
  },
  '和平': {
    id: 'peace_csl',
    word: '和平',
    duration: 1200,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, -0.1, 0], [0.15, -0.08, 0], [0.2, -0.06, 0]],
          index: [[0.05, 0.15, 0], [0.05, 0.22, 0], [0.05, 0.3, 0]],
          middle: [[0, 0.15, 0], [0, 0.22, 0], [0, 0.3, 0]],
          ring: [[-0.05, 0.05, 0], [-0.05, 0.08, 0], [-0.05, 0.1, 0]],
          pinky: [[-0.1, 0.05, 0], [-0.1, 0.08, 0], [-0.1, 0.1, 0]],
        },
      },
      {
        time: 1200,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, -0.1, 0], [0.15, -0.08, 0], [0.2, -0.06, 0]],
          index: [[0.05, 0.15, 0], [0.05, 0.22, 0], [0.05, 0.3, 0]],
          middle: [[0, 0.15, 0], [0, 0.22, 0], [0, 0.3, 0]],
          ring: [[-0.05, 0.05, 0], [-0.05, 0.08, 0], [-0.05, 0.1, 0]],
          pinky: [[-0.1, 0.05, 0], [-0.1, 0.08, 0], [-0.1, 0.1, 0]],
        },
      },
    ],
  },
};

const ASL_ANIMATIONS: Record<string, SignAnimation> = {
  hello: {
    id: 'hello_asl',
    word: 'hello',
    duration: 1500,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
          index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
          middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
          ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
          pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
        },
      },
      {
        time: 750,
        hand: 'right',
        positions: {
          wrist: [0, 0.1, 0],
          thumb: [[0.1, 0.1, 0], [0.15, 0.12, 0], [0.2, 0.14, 0]],
          index: [[0.1, 0.2, 0], [0.1, 0.25, 0], [0.1, 0.3, 0]],
          middle: [[0, 0.2, 0], [0, 0.25, 0], [0, 0.3, 0]],
          ring: [[-0.1, 0.2, 0], [-0.1, 0.25, 0], [-0.1, 0.3, 0]],
          pinky: [[-0.2, 0.2, 0], [-0.2, 0.25, 0], [-0.2, 0.3, 0]],
        },
      },
      {
        time: 1500,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
          index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
          middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
          ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
          pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
        },
      },
    ],
  },
  thank_you: {
    id: 'thank_you_asl',
    word: 'thank_you',
    duration: 2000,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0.1, 0, 0],
          thumb: [[0.05, 0, 0], [0.08, 0.02, 0], [0.1, 0.04, 0]],
          index: [[0.05, 0.08, 0], [0.05, 0.12, 0], [0.05, 0.16, 0]],
          middle: [[0, 0.08, 0], [0, 0.12, 0], [0, 0.16, 0]],
          ring: [[-0.05, 0.08, 0], [-0.05, 0.12, 0], [-0.05, 0.16, 0]],
          pinky: [[-0.1, 0.08, 0], [-0.1, 0.12, 0], [-0.1, 0.16, 0]],
        },
      },
      {
        time: 1000,
        hand: 'right',
        positions: {
          wrist: [-0.1, 0.1, 0],
          thumb: [[-0.05, 0.1, 0], [-0.02, 0.12, 0], [0, 0.14, 0]],
          index: [[-0.05, 0.18, 0], [-0.05, 0.22, 0], [-0.05, 0.26, 0]],
          middle: [[-0.1, 0.18, 0], [-0.1, 0.22, 0], [-0.1, 0.26, 0]],
          ring: [[-0.15, 0.18, 0], [-0.15, 0.22, 0], [-0.15, 0.26, 0]],
          pinky: [[-0.2, 0.18, 0], [-0.2, 0.22, 0], [-0.2, 0.26, 0]],
        },
      },
      {
        time: 2000,
        hand: 'right',
        positions: {
          wrist: [-0.1, 0.1, 0],
          thumb: [[-0.05, 0.1, 0], [-0.02, 0.12, 0], [0, 0.14, 0]],
          index: [[-0.05, 0.18, 0], [-0.05, 0.22, 0], [-0.05, 0.26, 0]],
          middle: [[-0.1, 0.18, 0], [-0.1, 0.22, 0], [-0.1, 0.26, 0]],
          ring: [[-0.15, 0.18, 0], [-0.15, 0.22, 0], [-0.15, 0.26, 0]],
          pinky: [[-0.2, 0.18, 0], [-0.2, 0.22, 0], [-0.2, 0.26, 0]],
        },
      },
    ],
  },
  peace: {
    id: 'peace_asl',
    word: 'peace',
    duration: 1200,
    keyframes: [
      {
        time: 0,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, -0.1, 0], [0.15, -0.08, 0], [0.2, -0.06, 0]],
          index: [[0.05, 0.15, 0], [0.05, 0.22, 0], [0.05, 0.3, 0]],
          middle: [[0, 0.15, 0], [0, 0.22, 0], [0, 0.3, 0]],
          ring: [[-0.05, 0.05, 0], [-0.05, 0.08, 0], [-0.05, 0.1, 0]],
          pinky: [[-0.1, 0.05, 0], [-0.1, 0.08, 0], [-0.1, 0.1, 0]],
        },
      },
      {
        time: 1200,
        hand: 'right',
        positions: {
          wrist: [0, 0, 0],
          thumb: [[0.1, -0.1, 0], [0.15, -0.08, 0], [0.2, -0.06, 0]],
          index: [[0.05, 0.15, 0], [0.05, 0.22, 0], [0.05, 0.3, 0]],
          middle: [[0, 0.15, 0], [0, 0.22, 0], [0, 0.3, 0]],
          ring: [[-0.05, 0.05, 0], [-0.05, 0.08, 0], [-0.05, 0.1, 0]],
          pinky: [[-0.1, 0.05, 0], [-0.1, 0.08, 0], [-0.1, 0.1, 0]],
        },
      },
    ],
  },
};

export interface SignAnimationGeneratorConfig {
  signLanguageType: SignLanguageType;
  animationSpeed: number;
  transitionDuration: number;
}

type AnimationProgressCallback = (handPose: HandPose, progress: number) => void;
type AnimationCompleteCallback = () => void;

class SignAnimationGeneratorService {
  private config: SignAnimationGeneratorConfig;
  private animationQueue: SignAnimation[] = [];
  private currentAnimation: SignAnimation | null = null;
  private animationFrame: number | null = null;
  private startTime: number = 0;
  private onProgressCallback: AnimationProgressCallback | null = null;
  private onCompleteCallback: AnimationCompleteCallback | null = null;
  private isPlaying: boolean = false;

  constructor(config: Partial<SignAnimationGeneratorConfig> = {}) {
    this.config = {
      signLanguageType: 'CSL',
      animationSpeed: 1.0,
      transitionDuration: DEFAULT_CONFIG.animation.transitionDuration,
      ...config,
    };
  }

  /**
   * 初始化动画生成器
   */
  async initialize(): Promise<boolean> {
    try {
      console.log('Initializing sign animation generator...');
      console.log('Sign language type:', this.config.signLanguageType);
      return true;
    } catch (error) {
      console.error('Failed to initialize sign animation generator:', error);
      return false;
    }
  }

  /**
   * 设置手语类型
   */
  setSignLanguageType(type: SignLanguageType): void {
    this.config.signLanguageType = type;
  }

  /**
   * 设置动画速度
   */
  setAnimationSpeed(speed: number): void {
    this.config.animationSpeed = Math.max(0.1, Math.min(3.0, speed));
  }

  /**
   * 设置进度回调
   */
  onProgress(callback: AnimationProgressCallback): void {
    this.onProgressCallback = callback;
  }

  /**
   * 设置完成回调
   */
  onComplete(callback: AnimationCompleteCallback): void {
    this.onCompleteCallback = callback;
  }

  /**
   * 获取动画数据
   */
  private getAnimation(word: string): SignAnimation | null {
    const animations = this.config.signLanguageType === 'CSL' ? CSL_ANIMATIONS : ASL_ANIMATIONS;
    return animations[word] || null;
  }

  /**
   * 文本转换为动画序列
   */
  textToAnimations(text: string): SignAnimation[] {
    const words = this.tokenize(text);
    const animations: SignAnimation[] = [];

    for (const word of words) {
      const animation = this.getAnimation(word);
      if (animation) {
        animations.push(animation);
      } else {
        // 如果没有找到动画，创建一个默认的"未知"手势
        animations.push(this.createDefaultAnimation(word));
      }
    }

    return animations;
  }

  /**
   * 分词处理
   */
  private tokenize(text: string): string[] {
    // 简单的分词逻辑，实际应用中需要更复杂的 NLP 处理
    if (this.config.signLanguageType === 'CSL') {
      // 中文按字符分割（简化版）
      return text.split('').filter((char) => char.trim() !== '');
    } else {
      // 英文按空格分割
      return text.toLowerCase().split(/\s+/).filter((word) => word.trim() !== '');
    }
  }

  /**
   * 创建默认动画
   */
  private createDefaultAnimation(word: string): SignAnimation {
    return {
      id: `default_${word}`,
      word,
      duration: DEFAULT_CONFIG.animation.defaultDuration,
      keyframes: [
        {
          time: 0,
          hand: 'right',
          positions: {
            wrist: [0, 0, 0],
            thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
            index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
            middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
            ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
            pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
          },
        },
        {
          time: DEFAULT_CONFIG.animation.defaultDuration,
          hand: 'right',
          positions: {
            wrist: [0, 0, 0],
            thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
            index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
            middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
            ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
            pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
          },
        },
      ],
    };
  }

  /**
   * 播放动画队列
   */
  play(text: string): void {
    // 停止当前动画
    this.stop();

    // 生成动画序列
    this.animationQueue = this.textToAnimations(text);

    if (this.animationQueue.length === 0) {
      return;
    }

    this.playNext();
  }

  /**
   * 播放下一个动画
   */
  private playNext(): void {
    if (this.animationQueue.length === 0) {
      this.isPlaying = false;
      if (this.onCompleteCallback) {
        this.onCompleteCallback();
      }
      return;
    }

    this.currentAnimation = this.animationQueue.shift()!;
    this.isPlaying = true;
    this.startTime = Date.now();

    this.animate();
  }

  /**
   * 动画循环
   */
  private animate(): void {
    if (!this.currentAnimation || !this.isPlaying) {
      return;
    }

    const elapsed = (Date.now() - this.startTime) * this.config.animationSpeed;
    const duration = this.currentAnimation.duration;
    const progress = Math.min(elapsed / duration, 1);

    // 计算当前帧的手部姿态
    const handPose = this.interpolateKeyframes(this.currentAnimation, progress);

    if (this.onProgressCallback) {
      this.onProgressCallback(handPose, progress);
    }

    if (progress < 1) {
      // 继续动画
      this.animationFrame = requestAnimationFrame(() => this.animate());
    } else {
      // 动画完成，播放下一个
      this.playNext();
    }
  }

  /**
   * 插值关键帧
   */
  private interpolateKeyframes(animation: SignAnimation, progress: number): HandPose {
    const keyframes = animation.keyframes;

    if (keyframes.length === 0) {
      return this.getDefaultHandPose();
    }

    if (keyframes.length === 1 || progress >= 1) {
      return this.keyframeToHandPose(keyframes[keyframes.length - 1]);
    }

    // 找到当前进度的关键帧
    let prevKeyframe = keyframes[0];
    let nextKeyframe = keyframes[1];

    for (let i = 1; i < keyframes.length; i++) {
      if (keyframes[i].time / animation.duration > progress) {
        nextKeyframe = keyframes[i];
        prevKeyframe = keyframes[i - 1];
        break;
      }
    }

    // 计算插值
    const prevTime = prevKeyframe.time / animation.duration;
    const nextTime = nextKeyframe.time / animation.duration;
    const t = (progress - prevTime) / (nextTime - prevTime);

    return this.lerpHandPose(
      this.keyframeToHandPose(prevKeyframe),
      this.keyframeToHandPose(nextKeyframe),
      t
    );
  }

  /**
   * 关键帧转手部姿态
   */
  private keyframeToHandPose(keyframe: AnimationKeyframe): HandPose {
    const positions = keyframe.positions;

    return {
      wrist: positions.wrist as [number, number, number],
      thumb: positions.thumb as [number, number, number][],
      index: positions.index as [number, number, number][],
      middle: positions.middle as [number, number, number][],
      ring: positions.ring as [number, number, number][],
      pinky: positions.pinky as [number, number, number][],
    };
  }

  /**
   * 线性插值手部姿态
   */
  private lerpHandPose(a: HandPose, b: HandPose, t: number): HandPose {
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const lerpVec3 = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => [
      lerp(a[0], b[0], t),
      lerp(a[1], b[1], t),
      lerp(a[2], b[2], t),
    ];

    return {
      wrist: lerpVec3(a.wrist, b.wrist, t),
      thumb: a.thumb.map((v, i) => lerpVec3(v, b.thumb[i], t)) as [number, number, number][],
      index: a.index.map((v, i) => lerpVec3(v, b.index[i], t)) as [number, number, number][],
      middle: a.middle.map((v, i) => lerpVec3(v, b.middle[i], t)) as [number, number, number][],
      ring: a.ring.map((v, i) => lerpVec3(v, b.ring[i], t)) as [number, number, number][],
      pinky: a.pinky.map((v, i) => lerpVec3(v, b.pinky[i], t)) as [number, number, number][],
    };
  }

  /**
   * 获取默认手部姿态
   */
  private getDefaultHandPose(): HandPose {
    return {
      wrist: [0, 0, 0],
      thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
      index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
      middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
      ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
      pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
    };
  }

  /**
   * 暂停动画
   */
  pause(): void {
    if (this.animationFrame !== null) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
    this.isPlaying = false;
  }

  /**
   * 恢复动画
   */
  resume(): void {
    if (!this.isPlaying && this.currentAnimation) {
      this.isPlaying = true;
      this.animate();
    }
  }

  /**
   * 停止动画
   */
  stop(): void {
    this.pause();
    this.animationQueue = [];
    this.currentAnimation = null;
    this.startTime = 0;
  }

  /**
   * 获取当前状态
   */
  get playing(): boolean {
    return this.isPlaying;
  }

  /**
   * 释放资源
   */
  dispose(): void {
    this.stop();
    this.onProgressCallback = null;
    this.onCompleteCallback = null;
  }
}

export default SignAnimationGeneratorService;