import type { ImageSourcePropType } from 'react-native';

export type OnboardingTitlePart = {
  color?: string;
  text: string;
};

export type OnboardingStep = {
  description: string;
  id: string;
  image: ImageSourcePropType;
  title: OnboardingTitlePart[];
};
