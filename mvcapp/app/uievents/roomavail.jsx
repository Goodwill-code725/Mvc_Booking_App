import { View, Text, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { SelectList } from 'react-native-dropdown-select-list';

const RoomStatus = () => {
  const router = useRouter(); // Initialize router

  // Room data (could be fetched from an API)
  const alumniRooms = [
    { id: 1, name: 'Standard', status: 'Available' },
    { id: 2, name: 'Deluxe', status: 'Not Available' },
  ];

  const guestHouseRooms = [
    { id: 1, name: 'Single Room', status: 'Available' },
    { id: 2, name: 'Double Room', status: 'Not Available' },
  ];

  const pioneerRooms = [
    { id: 1, name: 'Pioneer Room', status: 'Available' },
  ];

  const [selectedStatus, setSelectedStatus] = useState('');

  const statusData = [
    { key: '1', value: 'Available' },
    { key: '2', value: 'Not Available' },
    { key: '3', value: 'Fully Booked' },
  ];

  const handleUpdateRoomStatus = (roomId) => {
    // Update room status (you can integrate an API call here)
    if (selectedStatus) {
      Alert.alert('Success', `Room status updated to ${selectedStatus}`);
      // Update the room status logic would go here (e.g., API call)
    } else {
      Alert.alert('Error', 'Please select a status to update');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Manage Room Status</Text>

      {/* Alumni Rooms - Wrapping in flexbox */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Alumni Rooms</Text>

        <View style={styles.roomsContainer}>
          {alumniRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.name} Room</Text>
              <Text style={styles.roomStatus}>Status: {room.status}</Text>

              {/* Status Dropdown for updating */}
              <SelectList
                setSelected={setSelectedStatus} // Update status when an option is selected
                data={statusData} // Dropdown options
                save="value" // Save the value of the selected item
                placeholder="Select Status"
                style={styles.input} // Same style as input for consistency
              />

              {/* Update Status Button */}
              <Button
                title="Update Status"
                onPress={() => handleUpdateRoomStatus(room.id)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Guest House Rooms - Wrapping in flexbox */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Guest House Rooms</Text>

        <View style={styles.roomsContainer}>
          {guestHouseRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.name} Room</Text>
              <Text style={styles.roomStatus}>Status: {room.status}</Text>

              {/* Status Dropdown for updating */}
              <SelectList
                setSelected={setSelectedStatus} // Update status when an option is selected
                data={statusData} // Dropdown options
                save="value" // Save the value of the selected item
                placeholder="Select Status"
                style={styles.input} // Same style as input for consistency
              />

              {/* Update Status Button */}
              <Button
                title="Update Status"
                onPress={() => handleUpdateRoomStatus(room.id)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Pioneer Rooms - Wrapping in flexbox */}
      <View style={styles.roomSectionContainer}>
        <Text style={styles.subTitle}>Pioneer Rooms</Text>

        <View style={styles.roomsContainer}>
          {pioneerRooms.map((room) => (
            <View key={room.id} style={styles.roomBox}>
              <Text style={styles.roomTitle}>{room.name} Room</Text>
              <Text style={styles.roomStatus}>Status: {room.status}</Text>

              {/* Status Dropdown for updating */}
              <SelectList
                setSelected={setSelectedStatus} // Update status when an option is selected
                data={statusData} // Dropdown options
                save="value" // Save the value of the selected item
                placeholder="Select Status"
                style={styles.input} // Same style as input for consistency
              />

              {/* Update Status Button */}
              <Button
                title="Update Status"
                onPress={() => handleUpdateRoomStatus(room.id)}
                color="orange"
              />
            </View>
          ))}
        </View>
      </View>

      {/* Go Back Button */}
      <Button
        title="Go Back"
        onPress={() => router.push('/admintabs/admindashb')}
        color="blue"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5', // Light background for better visibility
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#555',
    textAlign: 'center',
  },
  roomSectionContainer: {
    flex: 1, // Allow this section to grow within the container
    marginBottom: 30, // Add spacing between sections
    borderWidth: 2, // Make the flexbox border visible
    borderColor: '#333', // Dark color for the border
    borderRadius: 8, // Rounded corners for the section
    padding: 10, // Padding inside the section for spacing
  },
  roomsContainer: {
    flexDirection: 'row', // Display rooms side by side
    flexWrap: 'wrap', // Allow wrapping if there are too many rooms
    justifyContent: 'space-between',
  },
  roomBox: {
    width: '48%', // Each room box takes 48% of the container width
    padding: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  roomTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  roomStatus: {
    fontSize: 16,
    color: '#555',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 15,
    width: '100%',
  },
});

export default RoomStatus;
