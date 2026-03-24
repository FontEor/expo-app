import { Platform } from 'react-native';
import { SpeechRecognitionResult, SignLanguageType } from '../types';

export interface SpeechRecognitionConfig {
  language: string;
  continuous: boolean;
  interimResults: boolean;
}

type SpeechRecognitionCallback = (result: SpeechRecognitionResult) => void;

// Web Speech Recognition types
interface WebSpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

declare global {
  interface Window {
    SpeechRecognition: new () => WebSpeechRecognition;
    webkitSpeechRecognition: new () => WebSpeechRecognition;
  }
}

class SpeechRecognitionService {
  private config: SpeechRecognitionConfig;
  private isListening = false;
  private onResultCallback: SpeechRecognitionCallback | null = null;
  private webRecognition: WebSpeechRecognition | null = null;

  constructor(config: Partial<SpeechRecognitionConfig> = {}) {
    this.config = {
      language: 'zh-CN',
      continuous: true,
      interimResults: true,
      ...config,
    };
  }

  async initialize(): Promise<boolean> {
    try {
      console.log('Initializing speech recognition...');
      console.log('Language:', this.config.language);

      if (Platform.OS === 'web') {
        // Check if Web Speech API is available
        if (typeof window !== 'undefined') {
          const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
          if (SpeechRecognition) {
            this.webRecognition = new SpeechRecognition();
            this.setupWebRecognition();
            return true;
          }
        }
        console.warn('Web Speech Recognition not available');
        return false;
      }

      return true;
    } catch (error) {
      console.error('Failed to initialize speech recognition:', error);
      return false;
    }
  }

  private setupWebRecognition(): void {
    if (!this.webRecognition) return;

    this.webRecognition.continuous = this.config.continuous;
    this.webRecognition.interimResults = this.config.interimResults;
    this.webRecognition.lang = this.config.language;

    this.webRecognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const text = finalTranscript || interimTranscript;
      if (text && this.onResultCallback) {
        this.onResultCallback({
          text,
          isFinal: finalTranscript.length > 0,
          confidence: 0.9,
        });
      }
    };

    this.webRecognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        console.error('Microphone permission denied');
      }
    };

    this.webRecognition.onend = () => {
      this.isListening = false;
    };

    this.webRecognition.onstart = () => {
      this.isListening = true;
    };
  }

  setLanguage(signLanguageType: SignLanguageType): void {
    this.config.language = signLanguageType === 'CSL' ? 'zh-CN' : 'en-US';
    if (this.webRecognition) {
      this.webRecognition.lang = this.config.language;
    }
  }

  onResult(callback: SpeechRecognitionCallback): void {
    this.onResultCallback = callback;
  }

  async startListening(): Promise<boolean> {
    if (this.isListening) {
      return true;
    }

    try {
      console.log('Starting speech recognition...');

      if (Platform.OS === 'web') {
        if (!this.webRecognition) {
          console.error('Web Speech Recognition not initialized');
          return false;
        }

        this.webRecognition.start();
        return true;
      }

      // Native platform would use expo-speech or react-native-voice
      // For now, just set the state
      this.isListening = true;
      return true;
    } catch (error) {
      console.error('Failed to start speech recognition:', error);
      this.isListening = false;
      return false;
    }
  }

  async stopListening(): Promise<void> {
    if (!this.isListening) {
      return;
    }

    console.log('Stopping speech recognition...');

    if (Platform.OS === 'web' && this.webRecognition) {
      this.webRecognition.stop();
    }

    this.isListening = false;
  }

  get listening(): boolean {
    return this.isListening;
  }

  dispose(): void {
    this.stopListening();
    this.webRecognition = null;
    this.onResultCallback = null;
  }
}

export default SpeechRecognitionService;