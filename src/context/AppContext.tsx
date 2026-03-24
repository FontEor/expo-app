import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, SignLanguageType } from '../types';

// 初始状态
const initialState: AppState = {
  signLanguageType: 'CSL',
  isListening: false,
  isDetecting: false,
  currentMode: 'sign-to-voice',
  recognizedText: '',
  isSpeaking: false,
};

// Action 类型
type AppAction =
  | { type: 'SET_SIGN_LANGUAGE_TYPE'; payload: SignLanguageType }
  | { type: 'SET_LISTENING'; payload: boolean }
  | { type: 'SET_DETECTING'; payload: boolean }
  | { type: 'SET_MODE'; payload: 'sign-to-voice' | 'voice-to-sign' }
  | { type: 'SET_RECOGNIZED_TEXT'; payload: string }
  | { type: 'APPEND_RECOGNIZED_TEXT'; payload: string }
  | { type: 'CLEAR_RECOGNIZED_TEXT' }
  | { type: 'SET_SPEAKING'; payload: boolean };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SIGN_LANGUAGE_TYPE':
      return { ...state, signLanguageType: action.payload };
    case 'SET_LISTENING':
      return { ...state, isListening: action.payload };
    case 'SET_DETECTING':
      return { ...state, isDetecting: action.payload };
    case 'SET_MODE':
      return { ...state, currentMode: action.payload };
    case 'SET_RECOGNIZED_TEXT':
      return { ...state, recognizedText: action.payload };
    case 'APPEND_RECOGNIZED_TEXT':
      return { ...state, recognizedText: state.recognizedText + action.payload };
    case 'CLEAR_RECOGNIZED_TEXT':
      return { ...state, recognizedText: '' };
    case 'SET_SPEAKING':
      return { ...state, isSpeaking: action.payload };
    default:
      return state;
  }
}

// Context 类型
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  setSignLanguageType: (type: SignLanguageType) => void;
  setListening: (listening: boolean) => void;
  setDetecting: (detecting: boolean) => void;
  setMode: (mode: 'sign-to-voice' | 'voice-to-sign') => void;
  setRecognizedText: (text: string) => void;
  appendRecognizedText: (text: string) => void;
  clearRecognizedText: () => void;
  setSpeaking: (speaking: boolean) => void;
}

// 创建 Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider 组件
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setSignLanguageType = (type: SignLanguageType) => {
    dispatch({ type: 'SET_SIGN_LANGUAGE_TYPE', payload: type });
  };

  const setListening = (listening: boolean) => {
    dispatch({ type: 'SET_LISTENING', payload: listening });
  };

  const setDetecting = (detecting: boolean) => {
    dispatch({ type: 'SET_DETECTING', payload: detecting });
  };

  const setMode = (mode: 'sign-to-voice' | 'voice-to-sign') => {
    dispatch({ type: 'SET_MODE', payload: mode });
  };

  const setRecognizedText = (text: string) => {
    dispatch({ type: 'SET_RECOGNIZED_TEXT', payload: text });
  };

  const appendRecognizedText = (text: string) => {
    dispatch({ type: 'APPEND_RECOGNIZED_TEXT', payload: text });
  };

  const clearRecognizedText = () => {
    dispatch({ type: 'CLEAR_RECOGNIZED_TEXT' });
  };

  const setSpeaking = (speaking: boolean) => {
    dispatch({ type: 'SET_SPEAKING', payload: speaking });
  };

  const value: AppContextType = {
    state,
    dispatch,
    setSignLanguageType,
    setListening,
    setDetecting,
    setMode,
    setRecognizedText,
    appendRecognizedText,
    clearRecognizedText,
    setSpeaking,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hook
export function useAppState() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppProvider');
  }
  return context;
}

export default AppContext;