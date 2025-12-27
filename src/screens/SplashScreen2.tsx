import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Image } from 'react-native';
import { Images } from '../utils/images';

interface SplashScreen2Props {
  navigation: any;
}

const { width } = Dimensions.get('window');

export const SplashScreen2: React.FC<SplashScreen2Props> = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const patternAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate logo
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(patternAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to onboarding after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Geometric patterns in upper half */}
      <Animated.View
        style={[
          styles.patternsContainer,
          {
            opacity: patternAnim,
          },
        ]}
      >
        {/* Small squares */}
        <View style={[styles.square, { top: 80, left: 50 }]} />
        <View style={[styles.square, { top: 120, right: 60 }]} />
        <View style={[styles.square, { top: 160, left: 80 }]} />
        <View style={[styles.square, { top: 200, right: 40 }]} />
        <View style={[styles.square, { top: 100, left: 200 }]} />
        <View style={[styles.square, { top: 140, right: 100 }]} />
        
        {/* Plus signs */}
        <View style={[styles.plus, { top: 90, left: 120 }]}>
          <View style={styles.plusHorizontal} />
          <View style={styles.plusVertical} />
        </View>
        <View style={[styles.plus, { top: 130, right: 80 }]}>
          <View style={styles.plusHorizontal} />
          <View style={styles.plusVertical} />
        </View>
        <View style={[styles.plus, { top: 170, left: 150 }]}>
          <View style={styles.plusHorizontal} />
          <View style={styles.plusVertical} />
        </View>
        <View style={[styles.plus, { top: 210, right: 120 }]}>
          <View style={styles.plusHorizontal} />
          <View style={styles.plusVertical} />
        </View>
      </Animated.View>

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo image */}
        <Image
          source={Images.logoWhite}
          style={styles.logoImage}
          resizeMode="contain"
        />
        <Text style={styles.logoTitle}>Drivelink</Text>
      </Animated.View>

      {/* Wave pattern at bottom */}
      <View style={styles.waveContainer}>
        <View style={styles.wave} />
        <View style={[styles.wave, styles.wave2]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A2B4D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  square: {
    position: 'absolute',
    width: 8,
    height: 8,
    backgroundColor: '#2563EB',
    opacity: 0.3,
  },
  plus: {
    position: 'absolute',
    width: 12,
    height: 12,
    opacity: 0.3,
  },
  plusHorizontal: {
    position: 'absolute',
    width: 12,
    height: 2,
    backgroundColor: '#2563EB',
    top: 5,
    left: 0,
  },
  plusVertical: {
    position: 'absolute',
    width: 2,
    height: 12,
    backgroundColor: '#2563EB',
    top: 0,
    left: 5,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 100,
  },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 16,
    tintColor: undefined, // Remove any tint
  },
  logoIcon: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  dOuterCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'absolute',
  },
  dTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 20,
    borderTopWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: '#FFFFFF',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    position: 'absolute',
    left: 30,
  },
  dLeftCircles: {
    position: 'absolute',
    left: 10,
    top: '50%',
    marginTop: -8,
  },
  dCircle: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginBottom: 4,
  },
  dConnectingLine: {
    width: 2,
    height: 8,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    left: 2,
    top: 3,
  },
  logoTitle: {
    fontSize: 32,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  waveContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 250,
    overflow: 'hidden',
  },
  wave: {
    position: 'absolute',
    bottom: 0,
    left: -50,
    right: -50,
    height: 200,
    backgroundColor: '#2563EB',
    opacity: 0.2,
    transform: [{ rotate: '-15deg' }],
    borderTopLeftRadius: 150,
    borderTopRightRadius: 150,
  },
  wave2: {
    height: 180,
    opacity: 0.15,
    transform: [{ rotate: '-10deg' }],
    bottom: 20,
  },
});

