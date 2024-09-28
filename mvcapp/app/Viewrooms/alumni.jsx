import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

const Alumni = () => {
  const roomInfo = {
    ratePerNight: '₱2,500',
    view: 'Mountain View',
    inclusions: [
      'Free Wi-Fi',
      'Complimentary breakfast',
      'Air conditioning',
      'Private bathroom',
      'Hot and cold shower',
    ],
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alumni Room</Text>
      
      {/* Room Rate */}
      <Text style={styles.label}>Rate per Night:</Text>
      <Text style={styles.value}>{roomInfo.ratePerNight}</Text>

      {/* Room View */}
      <Text style={styles.label}>View:</Text>
      <Text style={styles.value}>{roomInfo.view}</Text>

      {/* Inclusions */}
      <Text style={styles.label}>Inclusions:</Text>
      {roomInfo.inclusions.map((item, index) => (
        <Text key={index} style={styles.inclusionItem}>- {item}</Text>
      ))}

      {/* You can add an Image component here to display the room view later */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  inclusionItem: {
    fontSize: 14,
    color: '#333',
  },
});

export default Alumni;

