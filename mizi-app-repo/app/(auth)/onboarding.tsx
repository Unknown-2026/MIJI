import { Stack } from 'expo-router';

import { OnboardingScreen } from '@/features/auth/screens/OnboardingScreen';

export default function OnboardingRoute() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <OnboardingScreen />
    </>
  );
}
