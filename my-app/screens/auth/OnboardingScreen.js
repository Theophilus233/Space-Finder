import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../constant/colors';

const { height } = Dimensions.get('window');

const ONBOARDING_IMAGE = require('../../assets/onboarding.jpg');

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <Image source={ONBOARDING_IMAGE} style={styles.image} resizeMode="cover" />

    
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.05)']}
        style={styles.imageFade}
      />

      <View style={styles.card}>
        <View style={styles.grabber} />

        <View style={styles.content}>
          <View style={styles.accentBar} />
          <Text style={styles.eyebrow}>Welcome</Text>
          <Text style={styles.title}>Everything you need,{'\n'}in one place</Text>
          <Text style={styles.subtitle}>
            Manage your day, stay on top of what matters, and pick up right where you left off.
          </Text>

          <Pressable
            onPress={() => navigation?.navigate?.('SignUp')}
            style={({ pressed }) => [styles.getStartedButton, pressed && styles.buttonPressed]}
          >
            <LinearGradient
              colors={[COLORS.primary, '#8E7CFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.getStartedGradient}
            >
              <Text style={styles.getStartedText}>Get Started</Text>
            </LinearGradient>
          </Pressable>

          <Pressable
            onPress={() => navigation?.navigate?.('SignIn')}
            hitSlop={8}
            style={styles.signinWrapper}
          >
            <Text style={styles.signinText}>
              Already have an account? <Text style={styles.signinLink}>Sign In</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  image: {
    width: '100%',
    height: height * 0.52,
  },
  imageFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.52,
  },
  card: {
    flex: 1,
    marginTop: -32,
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
    alignSelf: 'center',
    marginTop: 12,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 40,
    justifyContent: 'flex-end',
  },
  accentBar: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginBottom: 16,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  title: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
    marginBottom: 14,
  },
  subtitle: {
    color: COLORS.subtext,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 32,
  },
  getStartedButton: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  getStartedGradient: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  getStartedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  signinWrapper: {
    alignSelf: 'center',
  },
  signinText: {
    color: COLORS.subtext,
    fontSize: 14,
  },
  signinLink: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});