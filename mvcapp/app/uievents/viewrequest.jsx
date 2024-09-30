import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

// Mock data for demonstration
const mockData = {
  name: 'John Doe',
  cellNumber: '+1234567890',
  receiptUrl: 'https://example.com/receipt.png',
  roomType: 'Family Plan',
  location: 'Guest House',
  checkInDate: '2024-09-20',
  checkOutDate: '2024-09-25',
  roomNumber: '101', // Added room number
};

const ViewRequest = () => {
  const router = useRouter();

  const handleBack = () => {
    router.push('/admintabs/bookings'); // Navigate to the bookings screen
  };

  const handleAccept = () => {
    console.log('Accepted');
    // Implement the logic for accepting the request
  };

  const handleDecline = () => {
    Alert.alert(
      'Decline Booking',
      'Are you sure you want to decline this request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            console.log('Declined');
            // Implement the logic for declining the request
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleAssignRoom = () => {
    router.push('/uievents/assignroom'); // Navigate to the Assign Room screen
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.header}>User Profile Information</Text>

      {/* Name */}
      <View style={styles.row}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.infoText}>{mockData.name}</Text>
      </View>

      {/* Cell Number */}
      <View style={styles.row}>
        <Text style={styles.label}>Cell Number:</Text>
        <Text style={styles.infoText}>{mockData.cellNumber}</Text>
      </View>

      {/* Location */}
      <View style={styles.row}>
        <Text style={styles.label}>Location:</Text>
        <Text style={styles.infoText}>{mockData.location}</Text>
      </View>

      {/* Room Type */}
      <View style={styles.row}>
        <Text style={styles.label}>Room Type:</Text>
        <Text style={styles.infoText}>{mockData.roomType}</Text>
      </View>

      {/* Room Number */}
      <View style={styles.row}>
        <Text style={styles.label}>Room Number:</Text>
        <Text style={styles.infoText}>{mockData.roomNumber}</Text>
      </View>
      
      {/* Check-In Date */}
      <View style={styles.row}>
        <Text style={styles.label}>Check-In Date:</Text>
        <Text style={styles.infoText}>{mockData.checkInDate}</Text>
      </View>

      {/* Check-Out Date */}
      <View style={styles.row}>
        <Text style={styles.label}>Check-Out Date:</Text>
        <Text style={styles.infoText}>{mockData.checkOutDate}</Text>
      </View>

      {/* Uploaded Receipt */}
      <View style={styles.receiptContainer}>
        <Text style={styles.label}>Uploaded Receipt:</Text>
        <Image
          source={{ uri: mockData.receiptUrl }} // Use the image source from the mock data
          style={styles.receiptImage}
        />
      </View>

      {/* Accept/Decline Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.acceptButton} onPress={handleAccept}>
          <Text style={styles.buttonText}>Accept</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.declineButton} onPress={handleDecline}>
          <Text style={styles.buttonText}>Decline</Text>
        </TouchableOpacity>
      </View>

      {/* Assign Room Button */}
      <View style={styles.assignButtonContainer}>
        <TouchableOpacity style={styles.assignButton} onPress={handleAssignRoom}>
          <Text style={styles.buttonText}>Assign Room</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5', // Minimalist background color
  },
  backButton: {
    padding: 10,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#666',
    width: '40%',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    width: '60%',
  },
  receiptContainer: {
    marginTop: 20,
    marginBottom: 30,
  },
  receiptImage: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    borderRadius: 4,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 1, // Add margin to separate from the Assign Room button
  },
  acceptButton: {
    backgroundColor: '#28a745',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  declineButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    flex: 1,
  },
  assignButtonContainer: {
    marginTop: 10, // Add some margin for spacing
  },
  assignButton: {
    backgroundColor: '#007bff', // Change the color as needed
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default ViewRequest;
