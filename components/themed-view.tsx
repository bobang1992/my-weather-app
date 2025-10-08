// components/themed-view.tsx
import React from 'react';
import { View, ViewProps, StyleProp, ViewStyle } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/theme';

export function ThemedView({ style, children, ...rest }: ViewProps & { style?: StyleProp<ViewStyle> }) {
  const scheme = useColorScheme() ?? 'light';
  const backgroundColor = Colors[scheme === 'dark' ? 'dark' : 'light'].background;
  return (
    <View style={[{ backgroundColor, flex: 1 }, style]} {...rest}>
      {children}
    </View>
  );
}
