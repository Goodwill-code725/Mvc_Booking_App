import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

const AssignRoom = () => {
  const router = useRouter();
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');

  const handleBack = () => {
    router.back(); // Navigate back to the previous screen
  };

  const handleAssign = () => {
    // Pass back roomType and roomNumber to the ViewRequest component
    router.push({
      pathname: '/uievents/viewrequest', // Assuming this is the path to your ViewRequest component
      params: { roomType, roomNumber },
    });
    console.log('Room assigned:', roomType, roomNumber);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Assign Room</Text>

      <TextInput
        style={styles.input}
        placeholder="Room Type"
        placeholderTextColor="#b0b0b0"
        value={roomType}
        onChangeText={setRoomType}
      />

      <TextInput
        style={styles.input}
        placeholder="Input Room Number"
        placeholderTextColor="#b0b0b0"
        value={roomNumber}
        onChangeText={setRoomNumber}
      />

      <TouchableOpacity style={styles.assignButton} onPress={handleAssign}>
        <Text style={styles.buttonText}>Assign</Text>
      </TouchableOpacity>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'flex-start',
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
    marginVertical: 20,
    color: '#333',
    textAlign: 'center',
    width: '100%',
  },
  input: {
    height: 50,
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  assignButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default AssignRoom;
