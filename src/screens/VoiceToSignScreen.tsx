import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
} from 'react-native-reanimated';
import { RootStackParamList, HandPose } from '../types';
import { Avatar3D, ControlBar, SignLanguageSelector } from '../components';
import { useAppState } from '../context/AppContext';
import {
  SpeechRecognitionService,
  SignAnimationGeneratorService,
} from '../services';
import { COLORS } from '../utils/constants';

type VoiceToSignScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'VoiceToSign'>;

interface VoiceToSignScreenProps {
  navigation: VoiceToSignScreenNavigationProp;
}

// 默认手部姿态
const defaultHandPose: HandPose = {
  wrist: [0.8, -0.5, 0],
  thumb: [
    [0.1, 0, 0],
    [0.15, 0.02, 0],
    [0.2, 0.04, 0],
  ],
  index: [
    [0.1, 0.1, 0],
    [0.1, 0.15, 0],
    [0.1, 0.2, 0],
  ],
  middle: [
    [0, 0.1, 0],
    [0, 0.15, 0],
    [0, 0.2, 0],
  ],
  ring: [
    [-0.1, 0.1, 0],
    [-0.1, 0.15, 0],
    [-0.1, 0.2, 0],
  ],
  pinky: [
    [-0.2, 0.1, 0],
    [-0.2, 0.15, 0],
    [-0.2, 0.2, 0],
  ],
};

export function VoiceToSignScreen({ navigation }: VoiceToSignScreenProps) {
  const { state, setListening, clearRecognizedText } = useAppState();

  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentHandPose, setCurrentHandPose] = useState<HandPose>(defaultHandPose);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationProgress, setAnimationProgress] = useState(0);

  // 服务实例
  const speechRecognitionRef = useRef<SpeechRecognitionService | null>(null);
  const animationGeneratorRef = useRef<SignAnimationGeneratorService | null>(null);

  // 初始化服务
  useEffect(() => {
    const initServices = async () => {
      // 初始化语音识别
      speechRecognitionRef.current = new SpeechRecognitionService();
      await speechRecognitionRef.current.initialize();
      speechRecognitionRef.current.onResult(handleSpeechResult);

      // 初始化动画生成器
      animationGeneratorRef.current = new SignAnimationGeneratorService({
        signLanguageType: state.signLanguageType,
      });
      await animationGeneratorRef.current.initialize();
      animationGeneratorRef.current.onProgress(handleAnimationProgress);
      animationGeneratorRef.current.onComplete(handleAnimationComplete);
    };

    initServices();

    return () => {
      speechRecognitionRef.current?.dispose();
      animationGeneratorRef.current?.dispose();
    };
  }, []);

  // 更新手语类型
  useEffect(() => {
    speechRecognitionRef.current?.setLanguage(state.signLanguageType);
    animationGeneratorRef.current?.setSignLanguageType(state.signLanguageType);
  }, [state.signLanguageType]);

  // 处理语音识别结果
  const handleSpeechResult = useCallback((result: { text: string; isFinal: boolean; confidence: number }) => {
    console.log('Speech recognized:', result);

    if (result.text) {
      setRecognizedText(result.text);

      // 如果是最终结果，开始播放动画
      if (result.isFinal) {
        playAnimation(result.text);
      }
    }
  }, []);

  // 处理动画进度
  const handleAnimationProgress = useCallback((handPose: HandPose, progress: number) => {
    setCurrentHandPose(handPose);
    setAnimationProgress(progress);
  }, []);

  // 处理动画完成
  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
    setAnimationProgress(0);
  }, []);

  // 播放手语动画
  const playAnimation = (text: string) => {
    if (!text.trim()) return;

    setIsAnimating(true);
    animationGeneratorRef.current?.play(text);
  };

  // 开始监听
  const handleStart = async () => {
    setIsLoading(true);

    try {
      const success = await speechRecognitionRef.current?.startListening() ?? false;

      if (success) {
        setIsListening(true);
        setListening(true);
        clearRecognizedText();
        setRecognizedText('');
      } else {
        Alert.alert('错误', '无法启动语音识别，请检查权限设置');
      }
    } catch (error) {
      console.error('Failed to start listening:', error);
      Alert.alert('错误', '无法启动语音识别');
    } finally {
      setIsLoading(false);
    }
  };

  // 停止监听
  const handleStop = async () => {
    await speechRecognitionRef.current?.stopListening();
    setIsListening(false);
    setListening(false);

    // 如果有识别到的文本，播放动画
    if (recognizedText) {
      playAnimation(recognizedText);
    }
  };

  // 切换模式
  const handleSwitchMode = () => {
    navigation.replace('SignToVoice');
  };

  // 返回
  const handleBack = () => {
    handleStop();
    animationGeneratorRef.current?.stop();
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* 顶部导航栏 */}
      <Animated.View entering={FadeIn.duration(300)} style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>语音转手语</Text>
        <View style={styles.placeholder} />
      </Animated.View>

      {/* 3D人物展示 */}
      <View style={styles.avatarContainer}>
        <Avatar3D
          handPose={currentHandPose}
          isAnimating={isAnimating}
          animationProgress={animationProgress}
        />

        {/* 动画状态指示 */}
        {isAnimating && (
          <Animated.View entering={FadeIn} style={styles.animatingBadge}>
            <Text style={styles.animatingText}>正在演示...</Text>
          </Animated.View>
        )}
      </View>

      {/* 手语选择器 */}
      <Animated.View entering={FadeIn.delay(200).duration(300)} style={styles.selectorContainer}>
        <SignLanguageSelector />
      </Animated.View>

      {/* 控制栏 */}
      <ControlBar
        mode="voice-to-sign"
        isActive={isListening}
        onStart={handleStart}
        onStop={handleStop}
        onSwitchMode={handleSwitchMode}
        recognizedText={recognizedText}
        isLoading={isLoading}
      />
    </SafeAreaView>
  );
}

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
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
  avatarContainer: {
    flex: 1,
    position: 'relative',
  },
  animatingBadge: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  animatingText: {
    fontSize: 14,
    color: '#4A90E2',
    backgroundColor: 'rgba(74, 144, 226, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  selectorContainer: {
    backgroundColor: 'rgba(26, 26, 46, 0.9)',
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 8,
  },
});

export default VoiceToSignScreen;