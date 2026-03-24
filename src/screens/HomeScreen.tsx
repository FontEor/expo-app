import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';
import { RootStackParamList } from '../types';
import { SignLanguageSelector } from '../components';
import { useAppState } from '../context/AppContext';
import { COLORS } from '../utils/constants';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { state } = useAppState();
  const buttonScale1 = useSharedValue(1);
  const buttonScale2 = useSharedValue(1);

  const button1Style = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale1.value }],
  }));

  const button2Style = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale2.value }],
  }));

  const handlePressIn = (scale: typeof buttonScale1) => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = (scale: typeof buttonScale1) => {
    scale.value = withSpring(1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* 头部 */}
      <Animated.View entering={FadeIn.delay(100).duration(400)} style={styles.header}>
        <Text style={styles.title}>手语翻译</Text>
        <Text style={styles.subtitle}>Sign Language Translator</Text>
      </Animated.View>

      {/* 手语选择器 */}
      <Animated.View entering={FadeInDown.delay(200).duration(400)}>
        <SignLanguageSelector />
      </Animated.View>

      {/* 功能入口 */}
      <View style={styles.modesContainer}>
        {/* 手语转语音 */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <TouchableOpacity
            onPressIn={() => handlePressIn(buttonScale1)}
            onPressOut={() => handlePressOut(buttonScale1)}
            onPress={() => navigation.navigate('SignToVoice')}
            activeOpacity={0.9}
          >
            <Animated.View style={[styles.modeCard, styles.modeCard1, button1Style]}>
              <Text style={styles.modeIcon}>🤟</Text>
              <View style={styles.modeContent}>
                <Text style={styles.modeTitle}>手语转语音</Text>
                <Text style={styles.modeDesc}>
                  Sign to Voice
                </Text>
                <Text style={styles.modeHint}>
                  使用摄像头捕捉手语动作，实时转换为语音
                </Text>
              </View>
              <Text style={styles.modeArrow}>→</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>

        {/* 语音转手语 */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <TouchableOpacity
            onPressIn={() => handlePressIn(buttonScale2)}
            onPressOut={() => handlePressOut(buttonScale2)}
            onPress={() => navigation.navigate('VoiceToSign')}
            activeOpacity={0.9}
          >
            <Animated.View style={[styles.modeCard, styles.modeCard2, button2Style]}>
              <Text style={styles.modeIcon}>🎤</Text>
              <View style={styles.modeContent}>
                <Text style={styles.modeTitle}>语音转手语</Text>
                <Text style={styles.modeDesc}>
                  Voice to Sign
                </Text>
                <Text style={styles.modeHint}>
                  语音识别后实时生成3D手语动画
                </Text>
              </View>
              <Text style={styles.modeArrow}>→</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* 底部信息 */}
      <Animated.View entering={FadeInDown.delay(500).duration(400)} style={styles.footer}>
        <Text style={styles.footerText}>
          当前手语: {state.signLanguageType === 'CSL' ? '中国手语 (CSL)' : '美国手语 (ASL)'}
        </Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  modesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 20,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  modeCard1: {
    backgroundColor: '#4A90E2',
  },
  modeCard2: {
    backgroundColor: '#7B68EE',
  },
  modeIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  modeContent: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 2,
  },
  modeDesc: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  modeHint: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 18,
  },
  modeArrow: {
    fontSize: 24,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
});

export default HomeScreen;