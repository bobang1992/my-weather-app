// hooks/useWeather.ts
import { useState } from 'react';
import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_ENDPOINT } from '@/constants/api';

export function useWeather() {
  const [weatherData, setWeatherData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchWeather(city: string) {
    if (!city) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${OPEN_WEATHER_ENDPOINT}?q=${encodeURIComponent(city)}&units=metric&appid=${OPEN_WEATHER_API_KEY}`
      );
      const data = await res.json();
      if (res.ok) {
        setWeatherData(data);
      } else {
        setWeatherData(null);
        setError(data.message || 'Could not fetch weather');
      }
    } catch (err) {
      setWeatherData(null);
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return { weatherData, loading, error, fetchWeather };
}
