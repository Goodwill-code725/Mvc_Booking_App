import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';

const Alumni = () => {
  const router = useRouter();
  const { apiUrl } = Constants.expoConfig.extra;
  const [modalVisible, setModalVisible] = useState(false);
  const [roomDetails, setRoomDetails] = useState({});
  const [allRoomsData, setAllRoomsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRoomData = async () => {
      try {
        setIsLoading(true);
  
        // Fetch Room 1 details
        const response1 = await fetch(`${apiUrl}/rooms/1`);
        const data1 = await response1.json();
  
        // Fetch Room 2 details
        const response2 = await fetch(`${apiUrl}/rooms/2`);
        const data2 = await response2.json();
  
        if (response1.ok && response2.ok) {
          setAllRoomsData([data1, data2]); // Assuming API returns data for each room
        } else {
          console.error('Failed to fetch rooms:', data1.message, data2.message);
        }
      } catch (error) {
        console.error('Error fetching rooms:', error);
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchRoomData();
  }, []);
  


  const getStatusColor = (status) => {
    if (status === 'Available') {
      return 'green'; // Green for Available
    } else if (status === 'Not Available' || status === 'Fully Booked') {
      return 'red'; // Red for Not Available or Fully Booked
    }
    return 'black'; // Default color if status doesn't match
  };




  // Function to fetch room details based on room ID
  const fetchRoomDetails = async (roomId) => {
    try {
      const response = await fetch(`${apiUrl}/rooms/${roomId}`);
      const data = await response.json();
      setRoomDetails(data);
      setModalVisible(true);
    } catch (error) {
      console.error('Error fetching room details:', error);
    }
  };

  const handleBack = () => {
    router.replace('/(tabs)/home'); // Navigates to the home screen
  };

  const handleBookNow = (roomId) => {
    const room = allRoomsData.find((r) => r.id === roomId);
    if (!room) {
      alert('Room information is unavailable. Please try again later.');
      return;
    }
  
    if (room.status === 'Not Available' || room.status === 'Fully Booked') {
      alert('The room is not available. Please try again later.');
    } else {
      router.push(`/userbooking/alumni`); // Adjust the path based on your routes
    }
  };
  
  
  return (
    <LinearGradient
      colors={['#e0f7fa', '#ffffff']} // Gradient colors
      style={styles.container}
    >
      {/* Fixed Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <FontAwesome name="arrow-left" size={24} color="#007bff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alumni Rooms</Text>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Room 1 Title */}
        <Text style={styles.roomTitle}>Standard Room</Text>

        {/* Room 1 Image */}
        <Image
          source={require('../pictures/dining.jpg')}
          style={styles.roomImage}
        />

        {/* Room 1 Information Container */}
        <View style={styles.roomInfoContainer}>
          <Text style={styles.label}>Rate per Night:</Text>
          <Text style={styles.value}>₱2,500</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>Mountain View</Text>

          <Text style={styles.label}>Inclusions:</Text>
          <Text style={styles.inclusionItem}>- Free Wi-Fi</Text>
          <Text style={styles.inclusionItem}>- Complimentary breakfast</Text>
          <Text style={styles.inclusionItem}>- Air conditioning</Text>
          <Text style={styles.inclusionItem}>- Private bathroom</Text>
          <Text style={styles.inclusionItem}>- Hot and cold shower</Text>
          
          {/* Book Now Button */}
          <TouchableOpacity
            style={[
              styles.bookNowButton,
              (isLoading || allRoomsData.find((r) => r.id === 1)?.status !== 'Available') && { backgroundColor: '#ccc' },
            ]}
            onPress={() => handleBookNow(1)}
            disabled={isLoading || allRoomsData.find((r) => r.id === 1)?.status !== 'Available'}
          >
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          {/* Room Availability Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={() => fetchRoomDetails(1)}>
            <Text style={styles.bookNowButtonText}>Room Availability</Text>
          </TouchableOpacity>
        </View>

        {/* Room 2 Title */}
        <Text style={styles.roomTitle}>Deluxe</Text>

        {/* Room 2 Image */}
        <Image
          source={require('../pictures/room.webp')}
          style={styles.roomImage}
        />

        {/* Room 2 Information Container */}
        <View style={styles.roomInfoContainer}>
          <Text style={styles.label}>Rate per Night:</Text>
          <Text style={styles.value}>₱3,000</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>City View</Text>

          <Text style={styles.label}>Inclusions:</Text>
          <Text style={styles.inclusionItem}>- Free Wi-Fi</Text>
          <Text style={styles.inclusionItem}>- Complimentary breakfast</Text>
          <Text style={styles.inclusionItem}>- Air conditioning</Text>
          <Text style={styles.inclusionItem}>- Private bathroom</Text>
          <Text style={styles.inclusionItem}>- Hot and cold shower</Text>
          <Text style={styles.inclusionItem}>- Mini-bar</Text>
          
          {/* Book Now Button */}
          <TouchableOpacity
            style={[
              styles.bookNowButton,
              (isLoading || allRoomsData.find((r) => r.id === 2)?.status !== 'Available') && { backgroundColor: '#ccc' },
            ]}
            onPress={() => handleBookNow(2)}
            disabled={isLoading || allRoomsData.find((r) => r.id === 2)?.status !== 'Available'}
          >
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          {/* Room Availability Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={() => fetchRoomDetails(2)}>
            <Text style={styles.bookNowButtonText}>Room Availability</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Us Section */}
        <View style={styles.contactContainer}>
          <Text style={styles.contactTitle}>Contact Us</Text>
          <Text style={styles.contactInfo}>For inquiries or reservations, please contact us at:</Text>
          <Text style={styles.phoneNumber}>Smart +63 917 123 4567</Text>
          <Text style={styles.phoneNumber}>Globe +63 917 987 6543</Text>
        </View>
      </ScrollView>

      {/* Modal for Room Availability */}
      <Modal
  visible={modalVisible}
  animationType="slide"
  transparent={true}
  onRequestClose={() => setModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContainer}>
      <Text style={styles.modalTitle}>Room Availability</Text>
      
      {/* Room Type, Number of Rooms, and Location */}
      <View style={styles.modalContent}>
        <Text style={styles.modalLabel}>Room Type:</Text>
        <Text style={styles.modalValue}>{roomDetails.roomType}</Text>

        <Text style={styles.modalLabel}>Room(s):</Text>
        <Text style={styles.modalValue}>{roomDetails.roomNumber}</Text>

       

        <Text style={styles.modalLabel}>Location:</Text>
        <Text style={styles.modalValue}>{roomDetails.location}</Text>
        
        <Text style={styles.modalLabel}>Will be available on:</Text>
        <Text style={styles.modalValue}>{new Date(roomDetails.date).toDateString()}</Text>

         {/* Status with conditional color */}
        <Text style={[styles.modalLabel, { color: getStatusColor(roomDetails.status) }]}>
          Status:
        </Text>
        <Text style={[styles.modalValue, { color: getStatusColor(roomDetails.status) }]}>
          {roomDetails.status}
        </Text>
      </View>

      {/* Close Button */}
      <TouchableOpacity style={styles.modalCloseButton} onPress={() => setModalVisible(false)}>
        <Text style={styles.modalCloseButtonText}>Close</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    // Removed flex: 1 to disable flexbox layout
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#F8F8F8',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
    height: 60,
    zIndex: 1,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  scrollContent: {
    padding: 20,
  },
  roomTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  roomImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderRadius: 10,
    marginBottom: 20,
  },
  roomInfoContainer: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    marginTop: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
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
  bookNowButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50, // Increased to make it more circular
    marginTop: 15,
    alignItems: 'center',
    width: 200, // Optionally set a width for consistency
    alignSelf: 'center', // Center the button horizontally
  },
  bookNowButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactContainer: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#F1F1F1',
    borderRadius: 10,
    marginBottom: 50, // Added marginBottom for extra space
  },
  contactTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  contactInfo: {
    fontSize: 16,
    marginBottom: 5,
    textAlign: 'center',
  },
  phoneNumber: {
    fontSize: 16,
    textAlign: 'center',
    // Removed color to prevent highlighting
  },
   modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent background for modal
  },
  modalContainer: {
    backgroundColor: 'white', // White background for modal
    padding: 20,
    borderRadius: 10,
    width: 300, // Fixed width for the modal
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center', // Center the title text
  },
  modalContent: {
    marginBottom: 20, // Space below content
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10, // Top margin for labels
  },
  modalValue: {
    fontSize: 16,
    color: '#555', // Default color for values
    marginBottom: 5, // Space between value items
  },
  modalCloseButton: {
    backgroundColor: '#007bff', // Blue background for close button
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    width: 150, // Fixed width for close button
    alignSelf: 'center', // Center the button
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Alumni;
