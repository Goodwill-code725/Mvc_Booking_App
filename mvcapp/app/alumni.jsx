import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';

const Alumni = () => {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numberOfPersons, setNumberOfPersons] = useState('');
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const handleDateChange = (event, selectedDate, type) => {
    const currentDate = selectedDate || (type === 'checkIn' ? checkInDate : checkOutDate);
    if (type === 'checkIn') {
      setShowCheckInPicker(false);
      setCheckInDate(currentDate);
    } else {
      setShowCheckOutPicker(false);
      setCheckOutDate(currentDate);
    }
  };

  const handleBookRoom = () => {
    console.log(`Booking Details:
      First Name: ${firstName}
      Last Name: ${lastName}
      Check-in Date: ${checkInDate ? checkInDate.toLocaleDateString() : ''}
      Check-out Date: ${checkOutDate ? checkOutDate.toLocaleDateString() : ''}
      Number of Persons: ${numberOfPersons}
    `);
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Book Alumni Room</Text>

      <TextInput
        style={styles.input}
        placeholder="First Name"
        placeholderTextColor="#b0b0b0"
        value={firstName}
        onChangeText={setFirstName}
      />
      <TextInput
        style={styles.input}
        placeholder="Last Name"
        placeholderTextColor="#b0b0b0"
        value={lastName}
        onChangeText={setLastName}
      />

      {/* Check-in Date Picker */}
      <TouchableOpacity onPress={() => setShowCheckInPicker(true)} style={styles.datePickerButton}>
        <TextInput
          style={styles.input}
          placeholder="Check-in Date"
          placeholderTextColor="#b0b0b0"
          value={checkInDate ? checkInDate.toLocaleDateString() : ''}
          editable={false}
        />
      </TouchableOpacity>
      {showCheckInPicker && (
        <DateTimePicker
          value={checkInDate || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={(event, selectedDate) => handleDateChange(event, selectedDate, 'checkIn')}
        />
      )}

      {/* Check-out Date Picker */}
      <TouchableOpacity onPress={() => setShowCheckOutPicker(true)} style={styles.datePickerButton}>
        <TextInput
          style={styles.input}
          placeholder="Check-out Date"
          placeholderTextColor="#b0b0b0"
          value={checkOutDate ? checkOutDate.toLocaleDateString() : ''}
          editable={false}
        />
      </TouchableOpacity>
      {showCheckOutPicker && (
        <DateTimePicker
          value={checkOutDate || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={(event, selectedDate) => handleDateChange(event, selectedDate, 'checkOut')}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="Number of Persons"
        placeholderTextColor="#b0b0b0"
        keyboardType="numeric"
        value={numberOfPersons}
        onChangeText={setNumberOfPersons}
      />

      <TouchableOpacity style={styles.uploadButton} onPress={() => { /* Future functionality */ }}>
        <Text style={styles.uploadButtonText}>Upload Receipt</Text>
      </TouchableOpacity>

      <Button title="Book Room" onPress={handleBookRoom} />

      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Text style={styles.backButtonText}>Back to Booking</Text>
      </TouchableOpacity>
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
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  uploadButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 15,
  },
  uploadButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  backButton: {
    backgroundColor: '#6c757d',
    padding: 15,
    borderRadius: 5,
    marginTop: 20,
  },
  backButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  datePickerButton: {
    marginBottom: 15,
  },
});

export default Alumni;
