import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Link } from 'expo-router';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const barStyle = colorScheme === 'dark' ? 'light-content' : 'dark-content';

  return (
    <View style={styles.container}>
      <StatusBar barStyle={barStyle} />
      <Text style={styles.title}>Mountain View College Booking App</Text>
      <Link href="/login" style={styles.link}>Book Now</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 20,
  },
  link: {
    color: 'blue',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
