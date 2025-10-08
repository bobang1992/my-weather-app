// components/ui/IconSymbol.tsx
import React from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { TextStyle, StyleProp } from 'react-native';

type Props = {
  name: 'house.fill' | 'cloud.fill' | 'cloud.sun.fill' | 'cloud.rain.fill' | 'search' | string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
};

/**
 * Simple cross-platform icon helper using MaterialIcons as a fallback.
 * Map SF-like names to Material icon names here.
 */
const MAPPING: Record<string, string> = {
  'house.fill': 'home',
  'cloud.fill': 'cloud',
  'cloud.sun.fill': 'wb-sunny', // approximate
  'cloud.rain.fill': 'umbrella',
  search: 'search',
};

export function IconSymbol({ name, size = 24, color = '#000', style }: Props) {
  const mapped = MAPPING[name] ?? name;
  return <MaterialIcons name={mapped as any} size={size} color={color} style={style} />;
}
