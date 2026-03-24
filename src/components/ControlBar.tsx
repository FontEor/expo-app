import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { COLORS } from '../utils/constants';

interface ControlBarProps {
  mode: 'sign-to-voice' | 'voice-to-sign';
  isActive: boolean;
  onStart: () => void;
  onStop: () => void;
  onSwitchMode: () => void;
  recognizedText?: string;
  isLoading?: boolean;
}

export function ControlBar({
  mode,
  isActive,
  onStart,
  onStop,
  onSwitchMode,
  recognizedText = '',
  isLoading = false,
}: ControlBarProps) {
  const pulseScale = useSharedValue(1);

  // 脉冲动画
  React.useEffect(() => {
    if (isActive) {
      pulseScale.value = withRepeat(
        withSequence(
          withSpring(1.1, { damping: 2, stiffness: 100 }),
          withSpring(1, { damping: 2, stiffness: 100 })
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = withSpring(1);
    }
  }, [isActive]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const mainButtonColor = isActive ? COLORS.error : COLORS.primary;
  const mainButtonIcon = isActive ? '⏹' : '▶';

  return (
    <View style={styles.container}>
      {/* 识别结果展示 */}
      {recognizedText !== '' && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>
            {mode === 'sign-to-voice' ? '识别结果' : 'Recognized'}
          </Text>
          <Text style={styles.resultText}>{recognizedText}</Text>
        </View>
      )}

      {/* 控制按钮 */}
      <View style={styles.controlsContainer}>
        {/* 模式切换 */}
        <TouchableOpacity
          style={styles.modeButton}
          onPress={onSwitchMode}
          activeOpacity={0.7}
        >
          <Text style={styles.modeButtonIcon}>🔄</Text>
          <Text style={styles.modeButtonText}>
            {mode === 'sign-to-voice' ? '手语→语音' : '语音→手语'}
          </Text>
        </TouchableOpacity>

        {/* 主控制按钮 */}
        <TouchableOpacity
          onPress={isActive ? onStop : onStart}
          activeOpacity={0.8}
          disabled={isLoading}
        >
          <Animated.View
            style={[
              styles.mainButton,
              { backgroundColor: mainButtonColor },
              pulseStyle,
            ]}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFF" size="large" />
            ) : (
              <Text style={styles.mainButtonIcon}>{mainButtonIcon}</Text>
            )}
          </Animated.View>
        </TouchableOpacity>

        {/* 占位（保持布局对称） */}
        <View style={styles.placeholder} />
      </View>

      {/* 状态指示 */}
      <View style={styles.statusContainer}>
        <View
          style={[
            styles.statusDot,
            { backgroundColor: isActive ? COLORS.success : COLORS.textSecondary },
          ]}
        />
        <Text style={styles.statusText}>
          {isLoading
            ? '加载中...'
            : isActive
            ? '正在识别...'
            : '点击开始识别'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  resultContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  resultText: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modeButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  modeButtonIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  modeButtonText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  mainButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  mainButtonIcon: {
    fontSize: 28,
    color: '#FFF',
  },
  placeholder: {
    width: 80,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
});

export default ControlBar;