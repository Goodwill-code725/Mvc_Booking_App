import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Modal, TouchableOpacity, useColorScheme } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient

// Component for Date Picker Modal
const DatePickerModal = ({ visible, onClose, onDaySelect, selectedDate }) => (
  <Modal transparent={true} visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalContainer}>
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={onDaySelect}
          markedDates={{ [selectedDate]: { selected: true, selectedColor: '#007bff' } }} // Changed to match your color scheme
          theme={{
            backgroundColor: 'white',
            calendarBackground: 'white',
            textSectionTitleColor: 'black',
            selectedDayBackgroundColor: '#007bff',
            selectedDayTextColor: 'white',
            todayTextColor: 'red',
            dayTextColor: 'black',
            textDisabledColor: '#d9e1e8',
            arrowColor: 'black',
            monthTextColor: 'black',
            indicatorColor: '#007bff',
          }}
        />
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);

const Pioneer = () => {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [showCheckInCalendar, setShowCheckInCalendar] = useState(false);
  const [showCheckOutCalendar, setShowCheckOutCalendar] = useState(false);
  const [numberOfPersons, setNumberOfPersons] = useState('');

  const handleDateSelect = (date) => {
    if (showCheckInCalendar) {
      setCheckInDate(date.dateString);
      setShowCheckInCalendar(false);
    } else if (showCheckOutCalendar) {
      setCheckOutDate(date.dateString);
      setShowCheckOutCalendar(false);
    }
  };

  const handleBookRoom = () => {
    console.log(`Pioneer Booking Details:
      First Name: ${firstName}
      Last Name: ${lastName}
      Check-in Date: ${checkInDate ? new Date(checkInDate).toLocaleDateString() : ''}
      Check-out Date: ${checkOutDate ? new Date(checkOutDate).toLocaleDateString() : ''}
      Number of Persons: ${numberOfPersons}
    `);
  };

  const handleBack = () => {
    router.push('/book');
  };

  return (
    <LinearGradient 
      colors={['#E2E4E6', '#F5F7FA']} // Lighter gradient colors for an exclusive feel
      style={styles.container}
    >
      <Text style={[styles.header, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Book Pioneer Room</Text>

      <View style={styles.formContainer}>
        <TextInput
          style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
          placeholder="First Name"
          placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
          value={firstName}
          onChangeText={setFirstName}
        />
        <TextInput
          style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
          placeholder="Last Name"
          placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
          value={lastName}
          onChangeText={setLastName}
        />

        {/* Check-in Date Picker */}
        <View style={styles.dateContainer}>
          <TextInput
            style={[styles.dateInput, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
            placeholder="Check-in"
            placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
            value={checkInDate ? new Date(checkInDate).toLocaleDateString() : ''}
            editable={false}
          />
          <TouchableOpacity 
            onPress={() => setShowCheckInCalendar(true)} 
            style={[styles.dateButton, { backgroundColor: colorScheme === 'dark' ? '#555' : 'black' }]}>
            <Text style={styles.buttonText}>Add Date</Text>
          </TouchableOpacity>
        </View>
        <DatePickerModal 
          visible={showCheckInCalendar}
          onClose={() => setShowCheckInCalendar(false)}
          onDaySelect={handleDateSelect}
          selectedDate={checkInDate}
        />

        {/* Check-out Date Picker */}
        <View style={styles.dateContainer}>
          <TextInput
            style={[styles.dateInput, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
            placeholder="Check-out"
            placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
            value={checkOutDate ? new Date(checkOutDate).toLocaleDateString() : ''}
            editable={false}
          />
          <TouchableOpacity 
            onPress={() => setShowCheckOutCalendar(true)} 
            style={[styles.dateButton, { backgroundColor: colorScheme === 'dark' ? '#555' : 'black' }]}>
            <Text style={styles.buttonText}>Add Date</Text>
          </TouchableOpacity>
        </View>
        <DatePickerModal 
          visible={showCheckOutCalendar}
          onClose={() => setShowCheckOutCalendar(false)}
          onDaySelect={handleDateSelect}
          selectedDate={checkOutDate}
        />

        <TextInput
          style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc' }]}
          placeholder="Number of Persons"
          placeholderTextColor={colorScheme === 'dark' ? '#aaa' : '#b0b0b0'}
          keyboardType="numeric"
          value={numberOfPersons}
          onChangeText={setNumberOfPersons}
        />

        <TouchableOpacity style={[styles.uploadButton, { backgroundColor: colorScheme === 'dark' ? '#555' : 'black' }]} onPress={() => { /* Future functionality */ }}>
          <Text style={styles.uploadButtonText}>Upload Receipt</Text>
        </TouchableOpacity>
      </View>

      {/* Buttons outside the form container */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.bookRoomButton} onPress={handleBookRoom}>
          <Text style={styles.bookRoomButtonText}>Book Room</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Back to Booking</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#CEB657',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  input: {
    height: 40,
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  dateInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateButton: {
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadButton: {
    padding: 15,
    borderRadius: 5,
    marginBottom: 15,
  },
  uploadButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 20,
    marginBottom: 40,
    alignItems: 'center',
  },
  bookRoomButton: {
    backgroundColor: '#CEB657',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: '90%', // Make it responsive
  },
  bookRoomButtonText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 5,
    width: '90%', // Make it responsive
    marginTop: 10,
  },
  backButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  calendarContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  closeButton: {
    marginTop: 15,
    padding: 10,
    backgroundColor: 'black',
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default Pioneer;
