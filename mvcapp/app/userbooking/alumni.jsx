import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, Keyboard } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router'; // Ensure this import is correct
import { LinearGradient } from 'expo-linear-gradient'; // Import LinearGradient

const CustomDatePicker = ({ visible, onClose, onDateSelect }) => (
  <Modal transparent={true} visible={visible} animationType="slide" onRequestClose={onClose}>
    <View style={styles.modalContainer}>
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={(day) => {
            onDateSelect(day.dateString);
            onClose();
          }}
          theme={{
            backgroundColor: 'white', // Background color of the calendar
            calendarBackground: 'white', // Background color of the calendar
            textSectionTitleColor: 'black', // Color of the month title
            selectedDayBackgroundColor: 'blue', // Color of the selected day
            selectedDayTextColor: 'white', // Color of the text on the selected day
            todayTextColor: 'red', // Color of the text for today
            dayTextColor: 'black', // Color of the text for days
            textDisabledColor: '#d9e1e8', // Color of the disabled text
            arrowColor: 'black', // Color of the arrows
            monthTextColor: 'black', // Color of the month text
            indicatorColor: 'blue', // Color of the indicator
          }}
          style={{ height: 400 }} // Adjust height as necessary
        />
      </View>
      <Pressable style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeButtonText}>Close</Text>
      </Pressable>
    </View>
  </Modal>
);

const Alumni = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [numberOfPersons, setNumberOfPersons] = useState('');
  const [phoneNumber, setPhoneNumber] = useState(''); // Added phone number state
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const router = useRouter();

  const handleDateSelect = (date, type) => {
    if (type === 'checkIn') {
      setCheckInDate(date);
    } else {
      setCheckOutDate(date);
    }
  };

  const handleBookRoom = () => {
    console.log(`Booking Details:
      First Name: ${firstName}
      Last Name: ${lastName}
      Check-in Date: ${checkInDate ? checkInDate.toLocaleDateString() : ''}
      Check-out Date: ${checkOutDate ? checkOutDate.toLocaleDateString() : ''}
      Number of Persons: ${numberOfPersons}
      Phone Number: ${phoneNumber} 
    `);
  };

  return (
    <LinearGradient 
      colors={['#E2E4E6', '#F5F7FA']} // Lighter gradient colors for an exclusive feel
      style={styles.container}
    >
      <Text style={styles.header}>Book Alumni Room</Text>

      {/* Flexbox container for all the inputs */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="First Name"
          placeholderTextColor="#b0b0b0"
          value={firstName}
          onChangeText={setFirstName}
          returnKeyType="next" // Adds a "next" button to the keyboard
          onSubmitEditing={() => { 
            lastNameInput.focus();
            Keyboard.dismiss(); // Close keyboard
          }}
        />
       <TextInput
        ref={(input) => { amountInput = input; }} // Reference for the amount input
        style={styles.input}
        placeholder="Number of Persons" // Added placeholder
        placeholderTextColor="#b0b0b0"
        keyboardType="numeric" // This triggers the numeric keypad
        value={numberOfPersons}
        onChangeText={setNumberOfPersons}
        returnKeyType="next" // Adds a "next" button to the keyboard
        onSubmitEditing={() => { 
          phoneNumberInput.focus();
          Keyboard.dismiss(); // Close keyboard
        }}
      />


        {/* Check-in Date Picker */}
        <View style={styles.dateContainer}>
          <TextInput
            style={styles.dateInput}
            placeholder="Check-in"
            placeholderTextColor="#b0b0b0"
            value={checkInDate ? checkInDate.toLocaleDateString() : ''}
            editable={false}
          />
          <Pressable onPress={() => setShowCheckInPicker(true)} style={styles.dateButton}>
            <Text style={styles.buttonText}>Add Date</Text>
          </Pressable>
        </View>
        {showCheckInPicker && (
          <CustomDatePicker
            visible={showCheckInPicker}
            onClose={() => setShowCheckInPicker(false)}
            onDateSelect={(date) => handleDateSelect(new Date(date), 'checkIn')}
          />
        )}

        {/* Check-out Date Picker */}
        <View style={styles.dateContainer}>
          <TextInput
            style={styles.dateInput}
            placeholder="Check-out"
            placeholderTextColor="#b0b0b0"
            value={checkOutDate ? checkOutDate.toLocaleDateString() : ''}
            editable={false}
          />
          <Pressable onPress={() => setShowCheckOutPicker(true)} style={styles.dateButton}>
            <Text style={styles.buttonText}>Add Date</Text>
          </Pressable>
        </View>
        {showCheckOutPicker && (
          <CustomDatePicker
            visible={showCheckOutPicker}
            onClose={() => setShowCheckOutPicker(false)}
            onDateSelect={(date) => handleDateSelect(new Date(date), 'checkOut')}
          />
        )}

        {/* Number of Persons and Phone Number */}
        <TextInput
        ref={(input) => { amountInput = input; }} // Reference for the amount input
        style={styles.input}
        placeholder="Amount"
        placeholderTextColor="#b0b0b0"
        keyboardType="numeric" // This triggers the numeric keypad
        value={numberOfPersons}
        onChangeText={setNumberOfPersons}
        returnKeyType="done" // Change to "done" to show the done button
        onSubmitEditing={() => { 
          Keyboard.dismiss(); // Close keyboard
        }}
      />


        <TextInput
          ref={(input) => { phoneNumberInput = input; }} // Reference for the phone number input
          style={styles.input}
          placeholder="Phone Number"
          placeholderTextColor="#b0b0b0"
          keyboardType="numeric" // This triggers the numeric keypad
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          returnKeyType="done" // Adds a "done" button to the keyboard
          onSubmitEditing={() => { 
            Keyboard.dismiss(); // Close keyboard
          }} // No logging here
        />

        <Pressable style={styles.uploadButton} onPress={() => { /* Future functionality */ }}>
          <Text style={styles.uploadButtonText}>Upload Receipt</Text>
        </Pressable>
      </View>

      {/* Buttons outside the form container */}
      <View style={styles.buttonContainer}>
        <View style={styles.buttonWrapper}>
          <Pressable style={styles.bookRoomButton} onPress={handleBookRoom}>
            <Text style={styles.bookRoomButtonText}>Book Room</Text>
          </Pressable>
        </View>
        <Pressable style={styles.backButton} onPress={() => router.push('/book')}>
          <Text style={styles.backButtonText}>Return</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center', // Center the calendar vertically
    alignItems: 'center', // Center the calendar horizontally
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional: dim background
  },
  calendarContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    elevation: 5, // Adds shadow effect for Android
    width: '90%', // Adjust width as necessary
    maxHeight: '80%', // Prevents the calendar from taking up too much space
  },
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
    flex: 1, // Ensures it takes up the remaining space
    justifyContent: 'space-between', // Space between elements
    borderWidth: 2,
    borderColor: '#CEB657',
    padding: 15, // Adjust padding for the form
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 1, // Adjust spacing 
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1, // Reduced from 15 to 10
  },
  dateInput: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dateButton: {
    backgroundColor: 'black', // Changed to black
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
  uploadButton: {
    backgroundColor: 'black', // Changed to black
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
    marginTop: 20, // Space above buttons
    marginBottom: 40, // Increased margin below buttons for more space
    alignItems: 'center', // Center the buttons
  },
  buttonWrapper: {
    width: '100%', // Full width for the button
    alignItems: 'center', // Center the button
    marginBottom: 10, // Space between buttons
  },
  bookRoomButton: {
    backgroundColor: '#8B4513', // Darker brown for the "Book Room" button
    paddingVertical: 12, // Adjusted padding for height
    paddingHorizontal: 20, // Adjusted padding for width
    borderRadius: 30, // Make it circular
    width: '80%', // Button width
    alignItems: 'center', // Center text
  },
  bookRoomButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#6C757D', // Adjusted color
    paddingVertical: 12, // Same as book room button
    paddingHorizontal: 20, // Same as book room button
    borderRadius: 30, // Same as book room button
    width: '80%', // Button width
    alignItems: 'center', // Center text
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#8B4513', // Changed to brown
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default Alumni;
