// components/WeatherCard.tsx
import React from 'react';
import { View, StyleSheet, Text, Image, ActivityIndicator } from 'react-native';
import { ThemedView } from './themed-view';
import { ThemedText } from './themed-text';

type Props = {
  weather?: any;
  loading?: boolean;
  error?: string | null;
};

export default function WeatherCard({ weather, loading, error }: Props) {
  if (loading) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.card}>
        <ThemedText>{error}</ThemedText>
      </ThemedView>
    );
  }

  if (!weather) return null;

  const iconCode = weather.weather?.[0]?.icon;
  const iconUrl = iconCode ? `https://openweathermap.org/img/wn/${iconCode}@2x.png` : undefined;
  const temp = Math.round(weather.main?.temp ?? 0);
  const desc = weather.weather?.[0]?.description ?? '';

  return (
    <ThemedView style={styles.card}>
      <ThemedText type="title">{weather.name}</ThemedText>
      {iconUrl ? <Image source={{ uri: iconUrl }} style={styles.icon} /> : null}
      <Text style={styles.tempText}>{temp}°C</Text>
      <Text style={styles.descText}>{desc}</Text>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 12,
    backgroundColor: '#E6F4FE',
    alignItems: 'center',
    marginTop: 12,
  },
  center: {
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { width: 80, height: 80, marginVertical: 8 },
  tempText: { fontSize: 28, fontWeight: '700' },
  descText: { fontSize: 16, fontStyle: 'italic', marginTop: 6 },
});
