import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router'; // For navigation with router.push

const AccRecovery = () => {
  const router = useRouter(); // Hook for navigation

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Recovery</Text>
      <Button title="Back" onPress={() => router.push('/admintabs/admindashb')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default AccRecovery;
