// constants/theme.ts
import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#1016c2ff',
    tint: '#0a7ea4',
    icon: '#687076',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#FFFFFF',
    icon: '#9BA1A6',
  },
};

export const Fonts = Platform.select({
  ios: { sans: 'system-ui', rounded: 'ui-rounded' },
  default: { sans: 'normal', rounded: 'normal' },
  web: { sans: "system-ui, -apple-system, 'Segoe UI', Roboto", rounded: "'SF Pro Rounded', sans-serif" },
});
