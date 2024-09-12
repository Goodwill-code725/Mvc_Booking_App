import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter

const Book = () => {
  const router = useRouter(); // Get the router object for navigation

  // Room types data with corresponding screen names
  const roomTypes = [
    { id: '1', name: 'Alumni', description: 'Comfortable rooms for alumni visitors.', screen: '/userbooking/alumni' },
    { id: '2', name: 'Guesthouse', description: 'Spacious guesthouse with amenities.', screen: '/userbooking/guesthouse' },
    { id: '3', name: 'Pioneer', description: 'Affordable rooms for students and staff.', screen: '/userbooking/pioneer' },
  ];

  // Handler function when a room type is selected
  const handleRoomSelect = (roomType) => {
    router.push(roomType.screen); // Navigate to the corresponding screen
  };

  return (
    <View style={styles.container}>
      
      <Text style={styles.header}>Book a Room</Text>
      
      {/* Display room types */}
      <FlatList
        data={roomTypes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.roomCard} onPress={() => handleRoomSelect(item)}>
            <Text style={styles.roomName}>{item.name}</Text>
            <Text style={styles.roomDescription}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  roomCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  roomName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  roomDescription: {
    fontSize: 14,
    color: 'gray',
  },
});

export default Book;
