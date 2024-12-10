import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Modal, Keyboard, Image, ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants'; 
import * as FileSystem from 'expo-file-system';



const handleImagePick = async () => {
  const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (permissionResult.granted === false) {
    alert("Permission to access camera roll is required!");
    return;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
    selectionLimit: 0, // Set to 0 to allow multiple selections
  });

  if (!result.canceled) {
    try {
      const base64Images = await Promise.all(
        result.assets.map(async (asset) => {
          const base64 = await FileSystem.readAsStringAsync(asset.uri, {
            encoding: FileSystem.EncodingType.Base64,
          });
          return base64;
        })
      );
      setPictureUrl((prevImages) => [...prevImages, ...base64Images]);
    } catch (error) {
      console.error("Error converting images to Base64:", error);
      alert("An error occurred while processing the images. Please try again.");
    }
  }
};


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
  const [houseName, setHouseName] = useState('');
  const [roomType, setRoomType] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);
  const [pictureUrl, setPictureUrl] = useState([]); // Changed to pictureUrl
  const [adminId, setAdminId] = useState(null);
  const router = useRouter();
  const { apiUrl } = Constants.expoConfig.extra;
  useEffect(() => {
    const fetchAdminId = async () => {
      try {
        const adminId = await AsyncStorage.getItem('adminId');
        if (adminId) {
          console.log('Retrieved admin ID:', adminId); // Debug log
          setAdminId(parseInt(adminId)); // Convert back to integer if needed
        } else {
          console.log('No admin ID found in AsyncStorage');
        }
      } catch (error) {
        console.error('Error retrieving admin ID:', error);
      }
    };
    
    fetchAdminId();
  }, []);

  const handleDateSelect = (date, type) => {
    type === 'checkIn' ? setCheckInDate(date) : setCheckOutDate(date);
  };

  const handleBookRoom = async () => {
    if (!adminId) {
      alert("Admin ID not found.");
      return;
    }
  
    const formData = new FormData();
    formData.append('firstname', firstName);
    formData.append('lastname', lastName);
    formData.append('checkInDate', checkInDate);
    formData.append('checkOutDate', checkOutDate);
    formData.append('phonenumber', phoneNumber);
    formData.append('amount', amount);
    formData.append('houseName', houseName);
    formData.append('roomType', roomType);
    formData.append('roomNumber', roomNumber);
    formData.append('adminId', adminId);
  
    // Remove the base64 conversion part and directly append the file objects
    if (pictureUrl && pictureUrl.length > 0) {
      try {
        for (let i = 0; i < pictureUrl.length; i++) {
          const imageUri = pictureUrl[i];
          const imageFile = {
            uri: imageUri,
            type: 'image/png', // Set the correct MIME type based on your image format
            name: `image_${i}.png`, // Dynamically name the file
          };
          formData.append('receiptImages', imageFile); // Append the image as a file object
        }
      } catch (error) {
        console.error("Error appending image files to FormData:", error);
        alert("An error occurred while processing the images.");
        return;
      }
    }
  
    try {
      const response = await fetch(`${apiUrl}/mvcapp/adminbooking/create`, {
        method: 'POST',
        body: formData,
      });
  
      if (response.ok) {
        alert('Room booked successfully!');
        setFirstName('');
        setLastName('');
        setCheckInDate(null);
        setCheckOutDate(null);
        setPhoneNumber('');
        setAmount('');
        setHouseName('');
        setRoomType('');
        setRoomNumber('');
        setPictureUrl([]); // Reset image array
      } else {
        alert('Failed to book room.');
        console.error('Booking failed with status:', response.status);
      }
    } catch (error) {
      console.error('Network error occurred during room booking:', error);
      alert('Network error occurred. Please try again.');
    }
  };
  
  



  const handleImagePick = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("Permission to access camera roll is required!");
      return;
    }
  
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      selectionLimit: 0, // Set to 0 to allow multiple selections
    });
  
    if (!result.canceled) {
      // Store image URIs directly
      setPictureUrl((prevImages) => [...prevImages, ...result.assets.map(asset => asset.uri)]);
    }
  };
  
  const removeImage = (uri) => {
    setPictureUrl(pictureUrl.filter(image => image !== uri));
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
          />
          <TextInput
            style={styles.input}
            placeholder="Last Name"
            placeholderTextColor="#b0b0b0"
            value={lastName}
            onChangeText={setLastName}
          />
          <TextInput
            style={styles.input}
            placeholder="House Name"
            placeholderTextColor="#b0b0b0"
            value={houseName}
            onChangeText={setHouseName}
          />
          <TextInput
            style={styles.input}
            placeholder="Room Type"
            placeholderTextColor="#b0b0b0"
            value={roomType}
            onChangeText={setRoomType}
          />
          <TextInput
            style={styles.input}
            placeholder="Room Number"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={roomNumber}
            onChangeText={setRoomNumber}
          />
          <View style={styles.dateContainer}>
            <TextInput
              style={styles.dateInput}
              placeholder="Check-in"
              placeholderTextColor="#b0b0b0"
              value={checkInDate || ''}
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
              onDateSelect={(date) => handleDateSelect(date, 'checkIn')}
            />
          )}
          <View style={styles.dateContainer}>
            <TextInput
              style={styles.dateInput}
              placeholder="Check-out"
              placeholderTextColor="#b0b0b0"
              value={checkOutDate || ''}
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
              onDateSelect={(date) => handleDateSelect(date, 'checkOut')}
            />
          )}
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
          />
          <TextInput
            style={styles.input}
            placeholder="Amount"
            placeholderTextColor="#b0b0b0"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <Pressable style={styles.uploadButton} onPress={handleImagePick}>
            <Text style={styles.uploadButtonText}>Upload Receipt</Text>
          </Pressable>
          <View style={styles.imageContainer}>
            {pictureUrl.map((uri, index) => (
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
