import { Platform, ViewStyle } from 'react-native';

export const colors = {
  primary: '#172a67',
  primaryDark: '#d9d9d9',
  primaryTint: '#3b5069',
  background: '#0F1B3D',
  surface: '#FFFFFF',
  border: '#ffffff',
  text: '#858585',
  textMuted: '#a2a2a2',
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
