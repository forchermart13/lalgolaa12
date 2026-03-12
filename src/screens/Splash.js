import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Splash = ({ navigation }) => {
  // Animation Values
  const fadeAnim = useSharedValue(0);
  const logoFadeAnim = useSharedValue(1);
  const scaleAnim = useSharedValue(0.7);
  const bgScaleAnim = useSharedValue(0.8);
  const titleSlideAnim = useSharedValue(hp('10%'));
  const subtitleSlideAnim = useSharedValue(hp('15%'));
  const particleAnim = useSharedValue(0);
  const glowAnim = useSharedValue(0);
  const textGlowAnim = useSharedValue(0);
  const charScaleAnim = useSharedValue(0.5);

  // Animated Styles
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoFadeAnim.value,
    transform: [{ scale: scaleAnim.value }],
  }));

  const bgStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bgScaleAnim.value }],
    opacity: fadeAnim.value,
  }));

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleSlideAnim.value }],
    opacity: fadeAnim.value,
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: subtitleSlideAnim.value }],
    opacity: fadeAnim.value,
  }));

  const particleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: particleAnim.value }],
    opacity: fadeAnim.value * 0.7,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowAnim.value,
    transform: [{ scale: glowAnim.value * 2 }],
  }));

  const textGlowStyle = useAnimatedStyle(() => ({
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: textGlowAnim.value * 10,
    textShadowColor: `rgba(0, 255, 170, ${textGlowAnim.value})`,
  }));

  const charStyle = (index) =>
    useAnimatedStyle(() => ({
      transform: [{ scale: withSpring(charScaleAnim.value + index * 0.05) }],
      opacity: fadeAnim.value,
    }));

  // Start Animations
  useEffect(() => {
    // Initial Animations
    fadeAnim.value = withTiming(1, { duration: 800 });
    scaleAnim.value = withSpring(1.1, { damping: 10, stiffness: 100 });
    bgScaleAnim.value = withTiming(1.3, { duration: 2500 });
    titleSlideAnim.value = withTiming(0, { duration: 1500, easing: Easing.out(Easing.exp) });
    subtitleSlideAnim.value = withTiming(0, { duration: 1800, easing: Easing.out(Easing.exp) });
    
    // Particle Pulse
    particleAnim.value = withRepeat(
      withSequence(
        withTiming(1.3, { duration: 1200 }),
        withTiming(1, { duration: 1200 })
      ),
      -1
    );
    
    // Glow Effects
    glowAnim.value = withSequence(
      withTiming(1, { duration: 1000 }),
      withTiming(0, { duration: 1500 })
    );

    // Text Glow Pulse
    textGlowAnim.value = withRepeat(
      withSequence(
        withTiming(0.8, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1
    );

    // Character Bounce Effect
    charScaleAnim.value = withSequence(
      withTiming(1.2, { duration: 300 }),
      withSpring(1, { damping: 3, stiffness: 200 })
    );

    // Logo Fade Out
    setTimeout(() => {
      logoFadeAnim.value = withTiming(0, { 
        duration: 1000,
        easing: Easing.out(Easing.cubic)
      });
    }, 2000);

    // Navigate After 3.5s
    setTimeout(() => navigation.replace('SC1'), 3500);
  }, []);

  // Animated Characters for "CDLMS"
  const LogoText = ({ text }) => (
    <View style={{ flexDirection: 'row' }}>
      {text.split('').map((char, i) => (
        <Animated.Text key={i} style={[styles.logoChar, charStyle(i)]}>
          {char}
        </Animated.Text>
      ))}
    </View>
  );

  // Floating Particles
  const particles = Array.from({ length: 12 }).map((_, i) => {
    const size = Math.random() * wp('3%') + wp('1.5%');
    const colors = ['#00FFAA', '#00DDFF', '#00FF77', '#88FF00'];
    const color = colors[i % colors.length];
    
    return (
      <Animated.View
        key={i}
        style={[
          styles.particle,
          particleStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            top: Math.random() * hp('100%'),
            left: Math.random() * wp('100%'),
          },
        ]}
      />
    );
  });

  return (
    <View style={styles.container}>
      {/* Background & Glow */}
      <Animated.View style={[styles.background, bgStyle]} />
      <Animated.View style={[styles.glowEffect, glowStyle]} />
      
      {/* Floating Particles */}
      {particles}
      
      {/* Logo with Fade-Out */}
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <View style={styles.logoOuterRing}>
          <View style={styles.logoMiddleRing}>
            <View style={styles.logoInnerCircle}>
              <LogoText text="CRED NEST" />
            </View>
          </View>
        </View>
      </Animated.View>
      
      {/* Animated Text */}
      <Animated.View style={[styles.textContainer, titleStyle]}>
        <Animated.Text style={[styles.title, textGlowStyle]}>
          Crednest Micro Care Foundation
        </Animated.Text>
      </Animated.View>
      
      <Animated.View style={[styles.textContainer, subtitleStyle]}>
        <Animated.Text style={[styles.subtitle, textGlowStyle]}>
Smart Devices, Smarter Finance.        </Animated.Text>
      </Animated.View>
      
      {/* Loading Bar */}
      <View style={styles.loadingContainer}>
        <View style={styles.loadingTrack}>
          <Animated.View style={[styles.loadingBar, { 
            width: fadeAnim.value * wp('60%'),
            opacity: fadeAnim.value
          }]} />
        </View>
      </View>
    </View>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  background: {
    position: 'absolute',
    width: wp('200%'),
    height: hp('200%'),
    borderRadius: wp('100%'),
    backgroundColor: '#001a12',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 170, 0.1)',
  },
  glowEffect: {
    position: 'absolute',
    width: wp('100%'),
    height: wp('100%'),
    borderRadius: wp('50%'),
    backgroundColor: 'rgba(0, 255, 170, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 170, 0.2)',
  },
  particle: {
    position: 'absolute',
    shadowColor: '#00FFAA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  logoContainer: {
    marginBottom: hp('5%'),
  },
  logoOuterRing: {
    width: wp('55%'),
    height: wp('55%'),
    borderRadius: wp('27.5%'),
    backgroundColor: 'rgba(0, 255, 170, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(0, 255, 170, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#00FFAA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  logoMiddleRing: {
    width: wp('45%'),
    height: wp('45%'),
    borderRadius: wp('22.5%'),
    backgroundColor: 'rgba(0, 255, 170, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(0, 255, 170, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInnerCircle: {
    width: wp('35%'),
    height: wp('35%'),
    borderRadius: wp('17.5%'),
    backgroundColor: 'rgba(0, 20, 15, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00FFAA',
    shadowColor: '#00FFAA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
  },
  logoChar: {
    fontSize: wp('4.7%'),
    fontWeight: 'bold',
    color: '#b756d4ff',
    letterSpacing: 1.5,
    marginHorizontal: 1,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: hp('2%'),
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('1.5%'),
    borderRadius: wp('2%'),
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 170, 0.1)',
  },
  title: {
    fontSize: wp('5.5%'),
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: wp('3.8%'),
    color: '#AAAAAA',
    letterSpacing: 0.8,
  },
  loadingContainer: {
    position: 'absolute',
    bottom: hp('15%'),
    width: wp('70%'),
    alignItems: 'center',
  },
  loadingTrack: {
    width: wp('60%'),
    height: hp('0.6%'),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: hp('0.3%'),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 170, 0.2)',
  },
  loadingBar: {
    height: '100%',
    backgroundColor: '#00FFAA',
    borderRadius: hp('0.3%'),
    shadowColor: '#00FFAA',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
  },
});

export default Splash;