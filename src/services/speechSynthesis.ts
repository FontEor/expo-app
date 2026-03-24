import { Platform } from 'react-native';
import { SignLanguageType } from '../types';
import { DEFAULT_CONFIG } from '../utils/constants';

// Type for Web Speech API
interface WebSpeechSynthesis {
  speak(utterance: SpeechSynthesisUtterance): void;
  cancel(): void;
  getVoices(): SpeechSynthesisVoice[];
}

export interface SpeechSynthesisConfig {
  language: string;
  rate: number;
  pitch: number;
  volume: number;
}

type SpeakStartCallback = () => void;
type SpeakEndCallback = () => void;

class SpeechSynthesisService {
  private config: SpeechSynthesisConfig;
  private isSpeaking = false;
  private onSpeakStartCallback: SpeakStartCallback | null = null;
  private onSpeakEndCallback: SpeakEndCallback | null = null;
  private currentUtterance: string | null = null;
  private webSynthesis: WebSpeechSynthesis | null = null;

  constructor(config: Partial<SpeechSynthesisConfig> = {}) {
    this.config = {
      language: 'zh-CN',
      rate: DEFAULT_CONFIG.speech.rate,
      pitch: DEFAULT_CONFIG.speech.pitch,
      volume: DEFAULT_CONFIG.speech.volume,
      ...config,
    };

    // Initialize Web Speech API for web platform
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.speechSynthesis) {
      this.webSynthesis = window.speechSynthesis;
    }
  }

  async initialize(): Promise<boolean> {
    try {
      console.log('Initializing speech synthesis...');
      const available = await this.isAvailable();
      if (!available) {
        console.warn('Speech synthesis may not be available on this device');
      }
      return true;
    } catch (error) {
      console.error('Failed to initialize speech synthesis:', error);
      return false;
    }
  }

  async isAvailable(): Promise<boolean> {
    if (Platform.OS === 'web') {
      return typeof window !== 'undefined' && 'speechSynthesis' in window;
    }
    return true;
  }

  setLanguage(signLanguageType: SignLanguageType): void {
    this.config.language = signLanguageType === 'CSL' ? 'zh-CN' : 'en-US';
  }

  setRate(rate: number): void {
    this.config.rate = Math.max(0.1, Math.min(2.0, rate));
  }

  setPitch(pitch: number): void {
    this.config.pitch = Math.max(0.5, Math.min(2.0, pitch));
  }

  setVolume(volume: number): void {
    this.config.volume = Math.max(0, Math.min(1.0, volume));
  }

  onSpeakStart(callback: SpeakStartCallback): void {
    this.onSpeakStartCallback = callback;
  }

  onSpeakEnd(callback: SpeakEndCallback): void {
    this.onSpeakEndCallback = callback;
  }

  async speak(text: string): Promise<void> {
    if (this.isSpeaking) {
      await this.stop();
    }

    if (!text || text.trim() === '') {
      return;
    }

    console.log('Speaking:', text);
    this.isSpeaking = true;
    this.currentUtterance = text;

    if (this.onSpeakStartCallback) {
      this.onSpeakStartCallback();
    }

    // Web platform
    if (Platform.OS === 'web') {
      this.speakWeb(text);
      return;
    }

    // Native platform (iOS/Android)
    try {
      const Speech = require('expo-speech');
      await Speech.speak(text, {
        language: this.config.language,
        rate: this.config.rate,
        pitch: this.config.pitch,
        volume: this.config.volume,
        onStart: () => {
          this.isSpeaking = true;
        },
        onDone: () => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          if (this.onSpeakEndCallback) {
            this.onSpeakEndCallback();
          }
        },
        onError: (error: Error) => {
          console.error('Speech error:', error);
          this.isSpeaking = false;
          this.currentUtterance = null;
          if (this.onSpeakEndCallback) {
            this.onSpeakEndCallback();
          }
        },
        onStopped: () => {
          this.isSpeaking = false;
          this.currentUtterance = null;
          if (this.onSpeakEndCallback) {
            this.onSpeakEndCallback();
          }
        },
      });
    } catch (error) {
      console.error('Failed to speak:', error);
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onSpeakEndCallback) {
        this.onSpeakEndCallback();
      }
    }
  }

  private speakWeb(text: string): void {
    if (!this.webSynthesis) {
      console.warn('Web Speech Synthesis not available');
      this.isSpeaking = false;
      if (this.onSpeakEndCallback) {
        this.onSpeakEndCallback();
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = this.config.language;
    utterance.rate = this.config.rate;
    utterance.pitch = this.config.pitch;
    utterance.volume = this.config.volume;

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onSpeakEndCallback) {
        this.onSpeakEndCallback();
      }
    };

    utterance.onerror = (event) => {
      console.error('Speech error:', event.error);
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onSpeakEndCallback) {
        this.onSpeakEndCallback();
      }
    };

    this.webSynthesis.speak(utterance);
  }

  async stop(): Promise<void> {
    if (!this.isSpeaking) {
      return;
    }

    console.log('Stopping speech...');

    if (Platform.OS === 'web' && this.webSynthesis) {
      this.webSynthesis.cancel();
    } else {
      try {
        const Speech = require('expo-speech');
        await Speech.stop();
      } catch (error) {
        console.error('Error stopping speech:', error);
      }
    }

    this.isSpeaking = false;
    this.currentUtterance = null;
  }

  async pause(): Promise<void> {
    await this.stop();
  }

  async resume(): Promise<void> {
    if (this.currentUtterance) {
      await this.speak(this.currentUtterance);
    }
  }

  get speaking(): boolean {
    return this.isSpeaking;
  }

  async getVoices(): Promise<SpeechSynthesisVoice[]> {
    if (Platform.OS === 'web' && this.webSynthesis) {
      return this.webSynthesis.getVoices();
    }

    try {
      const Speech = require('expo-speech');
      const voices = await Speech.getAvailableVoicesAsync();
      return voices;
    } catch (error) {
      console.error('Failed to get voices:', error);
      return [];
    }
  }

  dispose(): void {
    this.stop();
    this.onSpeakStartCallback = null;
    this.onSpeakEndCallback = null;
  }
}

export default SpeechSynthesisService;