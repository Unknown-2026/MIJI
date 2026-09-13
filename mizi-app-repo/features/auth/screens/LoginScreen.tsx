import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import {
  Alert,
  Animated,
  Easing,
  Linking,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MiziButton } from '@/components/ui/mizi-button';
import { AppFonts, palette } from '@/constants/theme';
import { loginCopy } from '@/features/auth/content';
import { authColors, authImages } from '@/features/auth/theme';

const loginKeywords = ['사진 단서', '힌트', '컬렉션 카드'];

export function LoginScreen() {
  const { height } = useWindowDimensions();
  const brandProgress = useRef(new Animated.Value(0)).current;
  const footerProgress = useRef(new Animated.Value(0)).current;
  const isCompact = height < 720;

  useEffect(() => {
    const animationConfig = {
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    };

    Animated.stagger(140, [
      Animated.timing(brandProgress, {
        ...animationConfig,
        toValue: 1,
      }),
      Animated.timing(footerProgress, {
        ...animationConfig,
        toValue: 1,
      }),
    ]).start();
  }, [brandProgress, footerProgress]);

  const handleKakaoLogin = () => {
    Haptics.selectionAsync().catch(() => undefined);
    Alert.alert('카카오 로그인', '백엔드 OAuth 연동 후 카카오 로그인을 연결할 예정입니다.');
  };

  const openTerms = () => {
    Linking.openURL('https://www.kakao.com/policy/terms');
  };

  const openPrivacyPolicy = () => {
    Linking.openURL('https://www.kakao.com/policy/privacy');
  };

  return (
    <SafeAreaView style={[styles.screen, isCompact && styles.screenCompact]}>
      <StatusBar style="dark" />

      <Animated.View
        style={[
          styles.brand,
          isCompact && styles.brandCompact,
          animatedEntrance(brandProgress, 18),
        ]}
      >
        <Image contentFit="contain" source={authImages.logoGreen} style={styles.logo} />
        <Text style={styles.tagline}>사진 속 미지를 여행하다</Text>
        <Text style={styles.headline}>
          사진 한 장에서 시작되는{'\n'}
          나만의 장소 탐험
        </Text>
        <Text style={styles.description}>
          공모전 사진 속 숨겨진 장소를 찾고{'\n'}
          나의 탐험 기록을 컬렉션으로 모아보세요.
        </Text>
        <View style={styles.keywordRow}>
          {loginKeywords.map((keyword) => (
            <View key={keyword} style={styles.keywordChip}>
              <Text style={styles.keywordText}>{keyword}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.footer,
          isCompact && styles.footerCompact,
          animatedEntrance(footerProgress, 18),
        ]}
      >
        <MiziButton
          label={loginCopy.kakaoButton}
          leftIcon="chat-bubble"
          onPress={handleKakaoLogin}
          variant="kakao"
        />
        <Text style={styles.terms}>
          계속하면{' '}
          <Text accessibilityRole="link" onPress={openTerms} style={styles.termsLink}>
            이용약관
          </Text>{' '}
          및{' '}
          <Text accessibilityRole="link" onPress={openPrivacyPolicy} style={styles.termsLink}>
            개인정보처리방침
          </Text>
          에 동의하게 됩니다
        </Text>
      </Animated.View>
    </SafeAreaView>
  );
}

function animatedEntrance(progress: Animated.Value, y: number) {
  return {
    opacity: progress,
    transform: [
      {
        translateY: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [y, 0],
        }),
      },
    ],
  };
}

const styles = StyleSheet.create({
  brand: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 28,
  },
  brandCompact: {
    paddingBottom: 14,
  },
  description: {
    color: authColors.muted,
    fontFamily: AppFonts.medium,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 14,
    textAlign: 'center',
  },
  footer: {
    paddingBottom: 26,
  },
  footerCompact: {
    paddingBottom: 18,
  },
  headline: {
    color: authColors.text,
    fontFamily: AppFonts.bold,
    fontSize: 24,
    lineHeight: 32,
    marginTop: 28,
    textAlign: 'center',
  },
  keywordChip: {
    backgroundColor: authColors.soft,
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  keywordRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 24,
  },
  keywordText: {
    color: authColors.accent,
    fontFamily: AppFonts.bold,
    fontSize: 12,
  },
  logo: {
    aspectRatio: 1030 / 429,
    width: 172,
  },
  screen: {
    backgroundColor: palette.bg,
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  screenCompact: {
    paddingTop: 18,
  },
  tagline: {
    color: authColors.accent,
    fontFamily: AppFonts.semiBold,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 16,
  },
  terms: {
    color: authColors.muted,
    fontFamily: AppFonts.semiBold,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 12,
    opacity: 0.8,
    textAlign: 'center',
  },
  termsLink: {
    color: authColors.accent,
    fontFamily: AppFonts.bold,
    fontSize: 11,
    textDecorationLine: 'underline',
  },
});
