import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Modal } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient

const Alumni = () => {
  const router = useRouter();

  const room1Info = {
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

  const room2Info = {
    ratePerNight: '₱3,000',
    view: 'City View',
    inclusions: [
      'Free Wi-Fi',
      'Complimentary breakfast',
      'Air conditioning',
      'Private bathroom',
      'Hot and cold shower',
      'Mini-bar',
    ],
  };

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [roomDetails, setRoomDetails] = useState({});

  const handleBack = () => {
    router.replace('/(tabs)/home'); // Navigates to the home screen
  };

  const handleBookNow = () => {
    router.push('/userbooking/alumni'); // Adjust the path based on your routes
  };

  const showRoomAvailability = (room) => {
    setRoomDetails(room);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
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
          <Text style={styles.value}>{room1Info.ratePerNight}</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>{room1Info.view}</Text>

          <Text style={styles.label}>Inclusions:</Text>
          {room1Info.inclusions.map((item, index) => (
            <Text key={index} style={styles.inclusionItem}>- {item}</Text>
          ))}
          
          {/* Book Now Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={handleBookNow}>
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          {/* Room Availability Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={() => showRoomAvailability({
            type: "Standard Room",
            number: "101",
            status: "Available",
            location: "1st Floor"
          })}>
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
          <Text style={styles.value}>{room2Info.ratePerNight}</Text>

          <Text style={styles.label}>View:</Text>
          <Text style={styles.value}>{room2Info.view}</Text>

          <Text style={styles.label}>Inclusions:</Text>
          {room2Info.inclusions.map((item, index) => (
            <Text key={index} style={styles.inclusionItem}>- {item}</Text>
          ))}
          
          {/* Book Now Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={handleBookNow}>
            <Text style={styles.bookNowButtonText}>Book Now</Text>
          </TouchableOpacity>

          {/* Room Availability Button */}
          <TouchableOpacity style={styles.bookNowButton} onPress={() => showRoomAvailability({
            type: "Deluxe Room",
            number: "102",
            status: "Booked",
            location: "2nd Floor"
          })}>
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
        onRequestClose={closeModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Room Availability</Text>
            <Text style={styles.modalContent}>Room Type: {roomDetails.type}</Text>
            <Text style={styles.modalContent}>Room Number: {roomDetails.number}</Text>
            <Text style={styles.modalContent}>Status: {roomDetails.status}</Text>
            <Text style={styles.modalContent}>Location: {roomDetails.location}</Text>

            <TouchableOpacity style={styles.closeModalButton} onPress={closeModal}>
              <Text style={styles.closeModalButtonText}>Close</Text>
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
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  modalContent: {
    fontSize: 18,
    marginBottom: 10,
  },
  closeModalButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    marginTop: 15,
  },
  closeModalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Alumni;
