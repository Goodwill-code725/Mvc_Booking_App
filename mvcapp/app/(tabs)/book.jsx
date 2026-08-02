import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter
import Constants from 'expo-constants';
import globalStyles from '../../styles/globalStyles';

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
    <View style={globalStyles.container}>
      <Text style={globalStyles.header}>Book a Room</Text>
      {/* Display room types */}
      <FlatList
        data={roomTypes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              globalStyles.card,
              !roomAvailability[item.name] && !isLoading && globalStyles.cardDisabled,
            ]}
            onPress={() => handleRoomSelect(item)}
            disabled={!roomAvailability[item.name] && !isLoading}
          >
            <Text style={globalStyles.title}>{item.name}</Text>
            <Text style={globalStyles.bodyMuted}>{item.description}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default Book;