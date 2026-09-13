import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MiziButton } from '@/components/ui/mizi-button';
import { AppFonts, palette } from '@/constants/theme';
import { onboardingSteps } from '@/features/auth/content';
import { authColors } from '@/features/auth/theme';

export function OnboardingScreen() {
  const [stepIndex, setStepIndex] = useState(0);
  const transitionProgress = useRef(new Animated.Value(1)).current;
  const currentStep = onboardingSteps[stepIndex];
  const isLastStep = stepIndex === onboardingSteps.length - 1;
  const canGoPrevious = stepIndex > 0;

  const moveToLogin = useCallback(() => router.replace('/login'), []);

  const handlePrevious = useCallback(() => {
    setStepIndex((previousIndex) => Math.max(previousIndex - 1, 0));
  }, []);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      moveToLogin();
      return;
    }

    setStepIndex((previousIndex) => previousIndex + 1);
  }, [isLastStep, moveToLogin]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) =>
          Math.abs(gestureState.dx) > 16 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy),
        onPanResponderRelease: (_, gestureState) => {
          const isHorizontalSwipe =
            Math.abs(gestureState.dx) > 56 && Math.abs(gestureState.dx) > Math.abs(gestureState.dy);

          if (!isHorizontalSwipe) {
            return;
          }

          if (gestureState.dx > 0 && canGoPrevious) {
            handlePrevious();
            return;
          }

          if (gestureState.dx < 0) {
            handleNext();
          }
        },
      }),
    [canGoPrevious, handleNext, handlePrevious],
  );

  useEffect(() => {
    transitionProgress.setValue(0);
    Animated.timing(transitionProgress, {
      duration: 360,
      easing: Easing.out(Easing.cubic),
      toValue: 1,
      useNativeDriver: true,
    }).start();
  }, [currentStep.id, transitionProgress]);

  return (
    <SafeAreaView style={styles.screen} {...panResponder.panHandlers}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.progressDots}>
            {onboardingSteps.map((step, index) => (
              <View
                key={step.id}
                style={[styles.progressDot, index === stepIndex && styles.progressDotActive]}
              />
            ))}
          </View>
          <Pressable
            accessibilityRole="button"
            hitSlop={12}
            onPress={moveToLogin}
            style={styles.skipButton}
          >
            <Text style={styles.skipLabel}>SKIP</Text>
          </Pressable>
        </View>

        <Animated.View
          style={[
            styles.imagePanel,
            {
              opacity: transitionProgress,
              transform: [
                {
                  translateY: transitionProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [18, 0],
                  }),
                },
                {
                  scale: transitionProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.98, 1],
                  }),
                },
              ],
            },
          ]}
        >
          <Image contentFit="contain" source={currentStep.image} style={styles.image} />
        </Animated.View>

        <Animated.View
          style={[
            styles.copy,
            {
              opacity: transitionProgress,
              transform: [
                {
                  translateY: transitionProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [16, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.title}>
            {currentStep.title.map((part, index) => (
              <Text key={`${part.text}-${index}`} style={part.color ? { color: part.color } : null}>
                {part.text}
              </Text>
            ))}
          </Text>
          <Text style={styles.description}>{currentStep.description}</Text>
        </Animated.View>

        <View style={styles.footer}>
          <MiziButton label={isLastStep ? '시작하기' : '다음'} onPress={handleNext} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 32,
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  copy: {
    marginTop: 30,
    paddingHorizontal: 10,
  },
  description: {
    color: authColors.text,
    fontFamily: AppFonts.medium,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 18,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: 24,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 34,
  },
  image: {
    aspectRatio: 4 / 3,
    width: '112%',
  },
  imagePanel: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    marginTop: 24,
    minHeight: 330,
  },
  progressDot: {
    backgroundColor: authColors.soft,
    borderRadius: 4,
    height: 8,
    width: 8,
  },
  progressDotActive: {
    backgroundColor: authColors.brand,
    width: 22,
  },
  progressDots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  screen: {
    backgroundColor: palette.bg,
    flex: 1,
  },
  skipButton: {
    alignSelf: 'center',
    paddingVertical: 4,
  },
  skipLabel: {
    color: authColors.muted,
    fontFamily: AppFonts.bold,
    fontSize: 15,
  },
  title: {
    color: authColors.text,
    fontFamily: AppFonts.bold,
    fontSize: 24,
    lineHeight: 33,
  },
});
