import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
} from 'react-native-reanimated';
import { RootStackParamList } from '../types';
import { CameraViewComponent, ControlBar, SignLanguageSelector } from '../components';
import { useAppState } from '../context/AppContext';
import {
  HandDetectionService,
  GestureClassifierService,
  SpeechSynthesisService,
} from '../services';
import { COLORS } from '../utils/constants';

type SignToVoiceScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'SignToVoice'>;

interface SignToVoiceScreenProps {
  navigation: SignToVoiceScreenNavigationProp;
}

export function SignToVoiceScreen({ navigation }: SignToVoiceScreenProps) {
  const { state, setDetecting, appendRecognizedText, clearRecognizedText, setSpeaking } = useAppState();

  const [isDetecting, setIsDetecting] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [handLandmarks, setHandLandmarks] = useState<Array<{ x: number; y: number }>>([]);

  // 服务实例
  const handDetectionRef = useRef<HandDetectionService | null>(null);
  const gestureClassifierRef = useRef<GestureClassifierService | null>(null);
  const speechSynthesisRef = useRef<SpeechSynthesisService | null>(null);

  // 累积的手势识别结果
  const gestureBufferRef = useRef<string[]>([]);
  const lastSpokenRef = useRef<string>('');

  // 初始化服务
  useEffect(() => {
    const initServices = async () => {
      // 初始化手部检测
      handDetectionRef.current = new HandDetectionService();
      await handDetectionRef.current.initialize();

      // 初始化手势分类器
      gestureClassifierRef.current = new GestureClassifierService({
        signLanguageType: state.signLanguageType,
      });
      await gestureClassifierRef.current.initialize();
      gestureClassifierRef.current.onGesture(handleGesture);

      // 初始化语音合成
      speechSynthesisRef.current = new SpeechSynthesisService();
      await speechSynthesisRef.current.initialize();
      speechSynthesisRef.current.onSpeakStart(() => setSpeaking(true));
      speechSynthesisRef.current.onSpeakEnd(() => setSpeaking(false));
    };

    initServices();

    return () => {
      handDetectionRef.current?.dispose();
      gestureClassifierRef.current?.dispose();
      speechSynthesisRef.current?.dispose();
    };
  }, []);

  // 更新手语类型
  useEffect(() => {
    gestureClassifierRef.current?.setSignLanguageType(state.signLanguageType);
    speechSynthesisRef.current?.setLanguage(state.signLanguageType);
  }, [state.signLanguageType]);

  // 处理手势识别结果
  const handleGesture = useCallback((gesture: { gesture: string; confidence: number }) => {
    console.log('Gesture recognized:', gesture);

    // 添加到手势缓冲区
    gestureBufferRef.current.push(gesture.gesture);

    // 保持缓冲区大小
    if (gestureBufferRef.current.length > 10) {
      gestureBufferRef.current.shift();
    }

    // 更新识别文本
    const newText = gestureBufferRef.current.join('');
    setRecognizedText(newText);
    appendRecognizedText(gesture.gesture);
  }, [appendRecognizedText]);

  // 开始检测
  const handleStart = async () => {
    setIsLoading(true);

    try {
      // 请求权限
      // 在实际应用中需要请求摄像头权限

      setIsDetecting(true);
      setDetecting(true);
      clearRecognizedText();
      gestureBufferRef.current = [];
      lastSpokenRef.current = '';
      setRecognizedText('');

      // 开始手部检测
      handDetectionRef.current?.startDetection();
    } catch (error) {
      console.error('Failed to start detection:', error);
      Alert.alert('错误', '无法启动摄像头，请检查权限设置');
    } finally {
      setIsLoading(false);
    }
  };

  // 停止检测
  const handleStop = () => {
    setIsDetecting(false);
    setDetecting(false);
    handDetectionRef.current?.stopDetection();

    // 播放识别的文本
    if (recognizedText && recognizedText !== lastSpokenRef.current) {
      speechSynthesisRef.current?.speak(recognizedText);
      lastSpokenRef.current = recognizedText;
    }
  };

  // 切换模式
  const handleSwitchMode = () => {
    navigation.replace('VoiceToSign');
  };

  // 返回
  const handleBack = () => {
    handleStop();
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* 顶部导航栏 */}
      <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>手语转语音</Text>
        <View style={styles.placeholder} />
      </Animated.View>

      {/* 摄像头视图 */}
      <View style={styles.cameraContainer}>
        <CameraViewComponent
          isActive={isDetecting}
          showOverlay={true}
          handLandmarks={handLandmarks}
        />
      </View>

      {/* 手语选择器 */}
      <Animated.View entering={FadeIn.delay(200).duration(300)} style={styles.selectorContainer}>
        <SignLanguageSelector />
      </Animated.View>

      {/* 控制栏 */}
      <ControlBar
        mode="sign-to-voice"
        isActive={isDetecting}
        onStart={handleStart}
        onStop={handleStop}
        onSwitchMode={handleSwitchMode}
        recognizedText={recognizedText}
        isLoading={isLoading}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#FFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  placeholder: {
    width: 40,
  },
  cameraContainer: {
    flex: 1,
  },
  selectorContainer: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 16,
    marginHorizontal: 16,
  },
});

export default SignToVoiceScreen;