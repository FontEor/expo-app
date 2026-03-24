import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { SignLanguageType } from '../types';
import { SIGN_LANGUAGE_CONFIG } from '../utils/constants';
import { useAppState } from '../context/AppContext';

interface SignLanguageSelectorProps {
  onSelect?: (type: SignLanguageType) => void;
}

export function SignLanguageSelector({ onSelect }: SignLanguageSelectorProps) {
  const { state, setSignLanguageType } = useAppState();
  const scaleCSL = useSharedValue(1);
  const scaleASL = useSharedValue(1);

  const handleSelect = (type: SignLanguageType) => {
    setSignLanguageType(type);
    if (onSelect) {
      onSelect(type);
    }

    // 动画效果
    if (type === 'CSL') {
      scaleCSL.value = withSpring(1.1, {}, () => {
        scaleCSL.value = withSpring(1);
      });
    } else {
      scaleASL.value = withSpring(1.1, {}, () => {
        scaleASL.value = withSpring(1);
      });
    }
  };

  const cslStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleCSL.value }],
  }));

  const aslStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleASL.value }],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>选择手语类型 / Sign Language</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          onPress={() => handleSelect('CSL')}
          activeOpacity={0.8}
        >
          <Animated.View
            style={[
              styles.button,
              state.signLanguageType === 'CSL' && styles.buttonActive,
              cslStyle,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                state.signLanguageType === 'CSL' && styles.buttonTextActive,
              ]}
            >
              中国手语
            </Text>
            <Text style={styles.buttonSubtext}>CSL</Text>
          </Animated.View>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleSelect('ASL')}
          activeOpacity={0.8}
        >
          <Animated.View
            style={[
              styles.button,
              state.signLanguageType === 'ASL' && styles.buttonActive,
              aslStyle,
            ]}
          >
            <Text
              style={[
                styles.buttonText,
                state.signLanguageType === 'ASL' && styles.buttonTextActive,
              ]}
            >
              American Sign
            </Text>
            <Text style={styles.buttonSubtext}>ASL</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    minWidth: 120,
  },
  buttonActive: {
    backgroundColor: '#E8F4FD',
    borderColor: '#4A90E2',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  buttonTextActive: {
    color: '#4A90E2',
  },
  buttonSubtext: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});

export default SignLanguageSelector;