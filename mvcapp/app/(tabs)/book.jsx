import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter
import Constants from 'expo-constants';

const Book = () => {
  const router = useRouter(); // Get the router object for navigation
  const { apiUrl } = Constants.expoConfig.extra;
  const [roomAvailability, setRoomAvailability] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Room types data with corresponding screen names
  const roomTypes = [
    { id: '1', name: 'Alumni', description: 'Comfortable rooms for alumni visitors.', screen: '/userbooking/alumni', roomIds: [1, 2] },
    { id: '2', name: 'Guesthouse', description: 'Spacious guesthouse with amenities.', screen: '/userbooking/guesthouse', roomIds: [3] },
    { id: '3', name: 'Pioneer', description: 'Affordable rooms for students and staff.', screen: '/userbooking/pioneer', roomIds: [4] },
  ];

  useEffect(() => {
    const fetchRoomAvailability = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${apiUrl}/api/rooms`);
        const data = await response.json();

        if (response.ok) {
          // Process availability by room types
          const availability = roomTypes.reduce((acc, roomType) => {
            const roomsForType = data.filter((room) => roomType.roomIds.includes(room.id));
            acc[roomType.name] = roomsForType.some((room) => room.status === 'Available');
            return acc;
          }, {});

          setRoomAvailability(availability);
        } else {
          console.error('Failed to fetch rooms:', data.message);
        }
      } catch (error) {
        console.error('Error fetching rooms:', error);
        Alert.alert('Error', 'Failed to fetch room availability. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoomAvailability();
  }, []);

  // Handler function when a room type is selected
  const handleRoomSelect = (roomType) => {
    if (isLoading) {
      Alert.alert('Loading', 'Please wait while we fetch availability.');
      return;
    }

    const isAvailable = roomAvailability[roomType.name];
    if (isAvailable) {
      router.push(roomType.screen); // Navigate to the corresponding screen
    } else {
      Alert.alert('Unavailable', `${roomType.name} is fully booked at the moment.`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book a Room</Text>

      {/* Display room types */}
      <FlatList
        data={roomTypes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.roomCard,
              !roomAvailability[item.name] && !isLoading && { backgroundColor: '#ccc' },
            ]}
            onPress={() => handleRoomSelect(item)}
            disabled={!roomAvailability[item.name] && !isLoading}
          >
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
