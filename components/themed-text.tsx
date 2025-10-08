// components/themed-text.tsx
import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'subtitle' | 'link';
};

export function ThemedText({ type = 'default', style, children, ...rest }: ThemedTextProps) {
  const scheme = useColorScheme() ?? 'light';
  const color = Colors[scheme === 'dark' ? 'dark' : 'light'].text;
  return (
    <Text style={[{ color }, styles[type], style]} {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  default: { fontSize: 16 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { fontSize: 18, fontWeight: '600' },
  link: { fontSize: 16, color: '#0a7ea4' },
});
