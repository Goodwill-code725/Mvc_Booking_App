import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, Keyboard, Image, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';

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
            backgroundColor: 'white',
            calendarBackground: 'white',
            textSectionTitleColor: 'black',
            selectedDayBackgroundColor: 'blue',
            selectedDayTextColor: 'white',
            todayTextColor: 'red',
            dayTextColor: 'black',
            textDisabledColor: '#d9e1e8',
            arrowColor: 'black',
            monthTextColor: 'black',
            indicatorColor: 'blue',
          }}
          style={{ height: 400 }}
        />
      </View>
      <Pressable style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeButtonText}>Close</Text>
      </Pressable>
    </View>
  </Modal>
);

const CreateBooking = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkInDate, setCheckInDate] = useState(null);
  const [checkOutDate, setCheckOutDate] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [houseName, setHouseName] = useState(''); // New state for house name
  const [roomType, setRoomType] = useState(''); // New state for room type
  const [roomNumber, setRoomNumber] = useState(''); // New state for room number
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [receiptImages, setReceiptImages] = useState([]);
  const router = useRouter();

  const handleDateSelect = (date, type) => {
    type === 'checkIn' ? setCheckInDate(date) : setCheckOutDate(date);
  };

  const handleBookRoom = async () => {
    try {
      const response = await fetch('http://192.168.100.67:4000/mvcapp/AdminBooking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          checkInDate,
          checkOutDate,
          phoneNumber,
          amount,
          houseName, // Include house name in request
          roomType, // Include room type in request
          roomNumber, // Include room number in request
          receiptImages,
        }),
      });

      const rawResponse = await response.text();
      const data = JSON.parse(rawResponse);

      if (response.ok) {
        alert('Room booked successfully!');
        // Reset all fields after booking
        setFirstName('');
        setLastName('');
        setCheckInDate(null);
        setCheckOutDate(null);
        setPhoneNumber('');
        setAmount('');
        setHouseName(''); // Reset house name
        setRoomType(''); // Reset room type
        setRoomNumber(''); // Reset room number
        setReceiptImages([]);
      } else {
        alert('Failed to book room.');
      }
    } catch (error) {
      alert('Network error occurred.');
    }
  };

  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      selectionLimit: 0,
    });

    if (!result.canceled) {
      setReceiptImages((prevImages) => [...prevImages, ...result.assets.map(asset => asset.uri)]);
    }
  };

  const removeImage = (uri) => {
    setReceiptImages(receiptImages.filter(image => image !== uri));
  };

  return (
    <LinearGradient colors={['#E2E4E6', '#F5F7FA']} style={styles.container}>
      <Text style={styles.header}>Admin Booking</Text>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          <TextInput
            style={styles.input}
            placeholder="First Name"
            placeholderTextColor="#b0b0b0"
            value={firstName}
            onChangeText={setFirstName}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            placeholderTextColor="#b0b0b0"
            value={lastName}
            onChangeText={setLastName}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            placeholder="House Name" // New input for house name
            placeholderTextColor="#b0b0b0"
            value={houseName}
            onChangeText={setHouseName}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            placeholder="Room Type" // New input for room type
            placeholderTextColor="#b0b0b0"
            value={roomType}
            onChangeText={setRoomType}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            placeholder="Room Number" // New input for room number
            placeholderTextColor="#b0b0b0"
            value={roomNumber}
            onChangeText={setRoomNumber}
            returnKeyType="next"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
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
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            returnKeyType="done"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          <Pressable style={styles.uploadButton} onPress={handleImagePick}>
            <Text style={styles.uploadButtonText}>Upload Receipt</Text>
          </Pressable>
          <View style={styles.imageContainer}>
            {receiptImages.map((uri, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.image} />
                <Pressable style={styles.removeButton} onPress={() => removeImage(uri)}>
                  <Text style={styles.removeButtonText}>Remove</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable style={styles.bookRoomButton} onPress={handleBookRoom}>
            <Text style={styles.bookRoomButtonText}>Book Room</Text>
          </Pressable>
          <Pressable style={styles.backButton} onPress={() => router.push('/admintabs/bookings')}>
            <Text style={styles.backButtonText}>Return</Text>
          </Pressable>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  scrollContainer: { paddingHorizontal: 20 },
  formContainer: { marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#d3d3d3',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#f2f2f2',
    marginBottom: 10,
  },
  dateContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  dateInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d3d3d3',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#f2f2f2',
  },
  dateButton: { marginLeft: 10, padding: 10, backgroundColor: '#5a67d8', borderRadius: 5 },
  buttonText: { color: 'white', fontWeight: 'bold' },
  uploadButton: { backgroundColor: '#4a5568', padding: 10, borderRadius: 5, alignItems: 'center' },
  uploadButtonText: { color: 'white', fontWeight: 'bold' },
  imageContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  imageWrapper: { margin: 5, position: 'relative' },
  image: { width: 100, height: 100, borderRadius: 5 },
  removeButton: { position: 'absolute', top: 0, right: 0, backgroundColor: 'red', padding: 2, borderRadius: 3 },
  removeButtonText: { color: 'white', fontSize: 10 },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 20 },
  bookRoomButton: { backgroundColor: '#2d3748', padding: 10, borderRadius: 5, alignItems: 'center', flex: 1, marginRight: 5 },
  bookRoomButtonText: { color: 'white', fontWeight: 'bold' },
  backButton: { backgroundColor: '#a0aec0', padding: 10, borderRadius: 5, alignItems: 'center', flex: 1, marginLeft: 5 },
  backButtonText: { color: 'white', fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  calendarContainer: { backgroundColor: 'white', borderRadius: 10, padding: 10, marginHorizontal: 20 },
  closeButton: { alignItems: 'center', padding: 10, backgroundColor: '#2d3748', borderRadius: 5, marginTop: 10 },
  closeButtonText: { color: 'white', fontWeight: 'bold' },
});

export default CreateBooking;
