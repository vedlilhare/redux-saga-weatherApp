import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  TextInput,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchWeatherRequest ,resetWeatherState } from '../redux/weatherSlice';
import type { RootState, AppDispatch } from '../redux/store';

export default function WeatherScreen() {
  const [city, setCity] = useState('');

  const dispatch = useDispatch<AppDispatch>();

  // ✅ Select only weather slice (no warning)
  const { loading, data, error } = useSelector(
    (state: RootState) => state.weather
  );

  const onSearch = () => {
    if (!city.trim()) {
      dispatch(resetWeatherState());
      alert('Please enter a city name');
      return;
    }
    Keyboard.dismiss();
    dispatch(fetchWeatherRequest(city.trim()));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌦️ Weather App</Text>

      <TextInput
        placeholder="Enter city name"
        value={city}
        onChangeText={setCity}
        style={styles.input}
        autoCapitalize="words"
        returnKeyType="search"
        onSubmitEditing={onSearch}
      />

      <Button title="Search Weather" onPress={onSearch} />

      {loading && <Text style={styles.info}>Loading...</Text>}
      {error && <Text style={styles.error}>❌ {error}</Text>}

      {data && (
        <View style={styles.result}>
          <Text style={styles.city}>{data.name}</Text>
          <Text style={styles.temp}>{data.main.temp} °C</Text>
          <Text>{data.weather[0].description}</Text>
        </View>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 10,
  },
  info: {
    marginTop: 10,
  },
  error: {
    marginTop: 10,
    color: 'red',
  },
  result: {
    marginTop: 20,
    alignItems: 'center',
  },
  city: {
    fontSize: 22,
    fontWeight: '600',
  },
  temp: {
    fontSize: 40,
    fontWeight: 'bold',
  },
});
