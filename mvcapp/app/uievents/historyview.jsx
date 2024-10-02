import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

// Mock data for demonstration
const mockData = {
  name: 'John Doe', 
  cellNumber: '+1234567890',
  receiptUrl: 'https://example.com/receipt.png', 
  roomType: 'Family Plan', 
  location: 'Guest House', 
  roomNumber: '305', 
  checkInDate: '2024-09-20', 
  checkOutDate: '2024-09-25', 
  status: 'Accepted', 
};

const HistoryView = () => {
  const router = useRouter();

  const handleBack = () => {
    router.push('/admintabs/history'); 
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
      <Text style={styles.header}>Request Information</Text>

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

      {/* Status */}
      <View style={styles.row}>
        <Text style={styles.label}>Status:</Text>
        <Text style={[styles.infoText, mockData.status === 'Accepted' ? styles.accepted : styles.declined]}>
          {mockData.status}
        </Text>
      </View>

      {/* Uploaded Receipt */}
      <View style={styles.receiptContainer}>
        <Text style={styles.label}>Uploaded Receipt:</Text>
        <Image
          source={{ uri: mockData.receiptUrl }} 
          style={styles.receiptImage}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5', 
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
  accepted: {
    color: 'green', 
  },
  declined: {
    color: 'red', 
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
});

export default HistoryView;
