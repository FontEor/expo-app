import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { HandPose } from '../types';

interface Avatar3DProps {
  handPose?: HandPose;
  isAnimating?: boolean;
  animationProgress?: number;
  style?: object;
}

// Default hand pose
const defaultHandPose: HandPose = {
  wrist: [0.8, -0.5, 0],
  thumb: [[0.1, 0, 0], [0.15, 0.02, 0], [0.2, 0.04, 0]],
  index: [[0.1, 0.1, 0], [0.1, 0.15, 0], [0.1, 0.2, 0]],
  middle: [[0, 0.1, 0], [0, 0.15, 0], [0, 0.2, 0]],
  ring: [[-0.1, 0.1, 0], [-0.1, 0.15, 0], [-0.1, 0.2, 0]],
  pinky: [[-0.2, 0.1, 0], [-0.2, 0.15, 0], [-0.2, 0.2, 0]],
};

// Animated Avatar using SVG (works on both web and native)
export function Avatar3D({
  handPose = defaultHandPose,
  isAnimating = false,
  animationProgress = 0,
  style,
}: Avatar3DProps) {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setRotation((r) => r + 2);
      }, 50);
      return () => clearInterval(interval);
    } else {
      setRotation(0);
    }
  }, [isAnimating]);

  // SVG-based animated avatar
  return (
    <View style={[styles.container, style]}>
      <View style={styles.avatarWrapper}>
        <svg
          viewBox="0 0 400 500"
          style={{
            width: '100%',
            height: '100%',
            transform: `rotate(${Math.sin(rotation * 0.05) * 5}deg)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Background gradient */}
          <defs>
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2D3748" />
              <stop offset="100%" stopColor="#1a1a2e" />
            </linearGradient>
            <linearGradient id="skinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5D0C5" />
              <stop offset="100%" stopColor="#E8BEAC" />
            </linearGradient>
          </defs>

          {/* Floor */}
          <ellipse cx="200" cy="480" rx="180" ry="30" fill="#2D3748" opacity="0.5" />

          {/* Body */}
          <ellipse cx="200" cy="400" rx="70" ry="100" fill="#4A5568" />
          <ellipse cx="200" cy="400" rx="60" ry="90" fill="#5A6578" />

          {/* Neck */}
          <rect x="185" y="290" width="30" height="40" fill="#E8BEAC" />

          {/* Head */}
          <ellipse cx="200" cy="260" rx="55" ry="65" fill="url(#skinGradient)" />

          {/* Hair */}
          <ellipse cx="200" cy="210" rx="50" ry="35" fill="#3D3D3D" />
          <ellipse cx="175" cy="230" rx="15" ry="20" fill="#3D3D3D" />
          <ellipse cx="225" cy="230" rx="15" ry="20" fill="#3D3D3D" />

          {/* Eyes */}
          <ellipse cx="180" cy="260" rx="12" ry="8" fill="white" />
          <ellipse cx="220" cy="260" rx="12" ry="8" fill="white" />
          <circle cx="182" cy="262" r="5" fill="#333" />
          <circle cx="222" cy="262" r="5" fill="#333" />

          {/* Eyebrows */}
          <path d="M 168 248 Q 180 243 192 248" stroke="#3D3D3D" strokeWidth="3" fill="none" />
          <path d="M 208 248 Q 220 243 232 248" stroke="#3D3D3D" strokeWidth="3" fill="none" />

          {/* Nose */}
          <path d="M 200 270 L 195 285 Q 200 290 205 285 L 200 270" fill="#D4A99A" />

          {/* Mouth */}
          <path d="M 185 300 Q 200 310 215 300" stroke="#C97B7B" strokeWidth="3" fill="none" />

          {/* Left arm */}
          <rect x="260" y="340" width="100" height="25" rx="12" fill="#4A5568" transform="rotate(-15, 260, 352)" />

          {/* Right arm (signing hand) */}
          <rect x="40" y="340" width="100" height="25" rx="12" fill="#4A5568" transform="rotate(15, 140, 352)" />

          {/* Right hand */}
          <g transform={`translate(${30 + Math.sin(rotation * 0.1) * 5}, ${300 + Math.cos(rotation * 0.1) * 3})`}>
            {/* Palm */}
            <ellipse cx="40" cy="50" rx="30" ry="35" fill="url(#skinGradient)" />

            {/* Thumb */}
            <rect x="5" y="35" width="18" height="35" rx="9" fill="#E8BEAC" transform="rotate(-30, 14, 52)" />

            {/* Index finger */}
            <rect x="25" y="5" width="14" height="45" rx="7" fill="#E8BEAC" />

            {/* Middle finger */}
            <rect x="42" y="0" width="14" height="50" rx="7" fill="#E8BEAC" />

            {/* Ring finger */}
            <rect x="59" y="5" width="14" height="45" rx="7" fill="#E8BEAC" />

            {/* Pinky */}
            <rect x="75" y="15" width="12" height="35" rx="6" fill="#E8BEAC" />
          </g>

          {/* Sign language indicator */}
          <text
            x="200"
            y="40"
            textAnchor="middle"
            fill="#4A90E2"
            fontSize="18"
            fontWeight="bold"
            fontFamily="system-ui, sans-serif"
          >
            手语演示 / Sign Demo
          </text>

          {/* Wave animation when signing */}
          {isAnimating && (
            <g>
              <circle cx="100" cy="100" r="15" fill="#4A90E2" opacity={0.3 + Math.sin(rotation * 0.2) * 0.3}>
                <animate attributeName="r" from="10" to="30" dur="1s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="1s" repeatCount="indefinite" />
              </circle>
            </g>
          )}
        </svg>

        {/* Status overlay */}
        {isAnimating && (
          <View style={styles.statusOverlay}>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>演示中...</Text>
            </View>
          </View>
        )}
      </View>

      {/* Progress bar */}
      {isAnimating && (
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${animationProgress * 100}%` }]} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  avatarWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusOverlay: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  statusBadge: {
    backgroundColor: 'rgba(74, 144, 226, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '600',
  },
  progressContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 2,
  },
});

export default Avatar3D;