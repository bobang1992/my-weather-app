// app/(tabs)/index.tsx
import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { useWeather } from "@/hooks/useWeather";
import WeatherCard from "@/components/WeatherCard";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const { weatherData, loading, error, fetchWeather } = useWeather();

  const onSearch = () => {
    if (city.trim()) fetchWeather(city.trim());
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ThemedText type="title" style={styles.title}>
          🌤 Weather App
        </ThemedText>

        <View style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="Enter city"
            placeholderTextColor="#888"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={onSearch}
            returnKeyType="search"
          />
          <TouchableOpacity onPress={onSearch} style={styles.searchBtn}>
            <IconSymbol name="search" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {loading && <WeatherCard loading />}
        {error && <WeatherCard error={error} />}
        {weatherData && <WeatherCard weather={weatherData} />}
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { marginBottom: 20, textAlign: "center" },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  searchBtn: {
    marginLeft: 8,
    backgroundColor: "#0a7ea4",
    padding: 12,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
