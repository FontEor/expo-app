import React, { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Platform, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

interface CameraViewComponentProps {
  onFrame?: (frameData: unknown) => void;
  isActive: boolean;
  showOverlay?: boolean;
  handLandmarks?: Array<{ x: number; y: number }>;
}

export function CameraViewComponent({
  onFrame,
  isActive,
  showOverlay = true,
  handLandmarks = [],
}: CameraViewComponentProps) {
  const scale = useSharedValue(1);
  const { width, height } = Dimensions.get('window');
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [videoStream, setVideoStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Request camera permission for web
  useEffect(() => {
    if (Platform.OS === 'web') {
      if (isActive && hasPermission === null) {
        navigator.mediaDevices
          .getUserMedia({ video: { facingMode: 'user' } })
          .then((stream) => {
            setHasPermission(true);
            setVideoStream(stream);
          })
          .catch(() => {
            setHasPermission(false);
          });
      }
      return () => {
        if (videoStream) {
          videoStream.getTracks().forEach((track) => track.stop());
        }
      };
    }
  }, [isActive]);

  // Attach video stream to video element
  useEffect(() => {
    if (Platform.OS === 'web' && videoRef.current && videoStream) {
      videoRef.current.srcObject = videoStream;
    }
  }, [videoStream]);

  // Web implementation
  if (Platform.OS === 'web') {
    if (!isActive) {
      return (
        <View style={styles.container}>
          <View style={styles.placeholder}>
            <Animated.Text style={[styles.placeholderText, animatedStyle]}>
              Camera Off
            </Animated.Text>
          </View>
        </View>
      );
    }

    if (hasPermission === false) {
      return (
        <View style={styles.container}>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Camera permission required
            </Text>
            <Text style={styles.hintText}>
              Please allow camera access in your browser settings
            </Text>
          </View>
        </View>
      );
    }

    if (hasPermission === null) {
      return (
        <View style={styles.container}>
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Requesting camera access...</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)',
          }}
        />
        {showOverlay && (
          <View style={styles.overlay}>
            {handLandmarks.map((landmark, index) => (
              <View
                key={index}
                style={[
                  styles.landmark,
                  {
                    left: landmark.x * width,
                    top: landmark.y * height,
                  },
                ]}
              />
            ))}
            <View style={styles.guideFrame}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
            </View>
            <View style={styles.hintContainer}>
              <Text style={styles.hintText}>Position your hands in the frame</Text>
            </View>
          </View>
        )}
      </View>
    );
  }

  // Native implementation (iOS/Android)
  // Dynamic import to avoid web bundling issues
  const CameraViewNative = require('expo-camera').CameraView;
  const useCameraPermissions = require('expo-camera').useCameraPermissions;
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    return (
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Animated.Text style={[styles.placeholderText, animatedStyle]}>
            Loading camera...
          </Animated.Text>
        </View>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.placeholder}>
          <Animated.Text style={[styles.placeholderText, animatedStyle]}>
            Camera permission required
          </Animated.Text>
        </View>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {isActive ? (
        <CameraViewNative
          ref={cameraRef}
          style={styles.camera}
          facing="front"
          mode="video"
          mute={true}
        >
          {showOverlay && (
            <View style={styles.overlay}>
              {handLandmarks.map((landmark, index) => (
                <View
                  key={index}
                  style={[
                    styles.landmark,
                    {
                      left: landmark.x * width,
                      top: landmark.y * height,
                    },
                  ]}
                />
              ))}
              <View style={styles.guideFrame}>
                <View style={[styles.corner, styles.topLeft]} />
                <View style={[styles.corner, styles.topRight]} />
                <View style={[styles.corner, styles.bottomLeft]} />
                <View style={[styles.corner, styles.bottomRight]} />
              </View>
              <View style={styles.hintContainer}>
                <Text style={styles.hintText}>Position your hands in the frame</Text>
              </View>
            </View>
          )}
        </CameraViewNative>
      ) : (
        <View style={styles.placeholder}>
          <Animated.Text style={[styles.placeholderText, animatedStyle]}>
            Camera Off
          </Animated.Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  landmark: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00FF00',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  guideFrame: {
    width: 250,
    height: 300,
    borderWidth: 0,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#4A90E2',
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    borderTopLeftRadius: 15,
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0,
    borderTopRightRadius: 15,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0,
    borderBottomLeftRadius: 15,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderBottomRightRadius: 15,
  },
  hintContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hintText: {
    color: '#FFFFFF',
    fontSize: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  placeholderText: {
    color: '#666',
    fontSize: 16,
  },
});

export default CameraViewComponent;