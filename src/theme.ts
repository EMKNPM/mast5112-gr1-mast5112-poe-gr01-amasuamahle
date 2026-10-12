import { Platform, ViewStyle } from 'react-native';

export const colors = {
  primary: '#7e7e7e',
  primaryDark: '#262626',
  primaryTint: '#c9c9c9',
  background: '#FAF8FD',
  surface: '#FFFFFF',
  border: '#ffffff',
  text: '#1F1A2B',
  textMuted: '#3a3a3a',
  danger: '#B3261E',
  dangerTint: '#FDECEA',
  success: '#2E7D32',
  white: '#FFFFFF',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 8, md: 12, lg: 20 };

export const fontSize = { small: 13, body: 16, subtitle: 18, title: 24, hero: 30 };

export const cardShadow: ViewStyle = Platform.select<ViewStyle>({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  default: { elevation: 3 },
}) as ViewStyle;
