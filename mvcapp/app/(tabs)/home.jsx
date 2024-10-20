import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router'; // Import the useRouter hook

const Home = () => {
  const router = useRouter(); // Initialize the useRouter hook

  // Sample data to represent user requests and their statuses
  const requests = [
    { id: 1, room: 'Alumni', status: 'Accepted' },
    { id: 2, room: 'Guest House', status: 'Pending' },
    { id: 3, room: 'Pioneer', status: 'Declined' },
    { id: 4, room: 'Alumni', status: 'Accepted' },
    { id: 5, room: 'Guest House', status: 'Pending' },
    { id: 6, room: 'Pioneer', status: 'Declined' },
    { id: 7, room: 'Alumni', status: 'Accepted' },
    { id: 8, room: 'Guest House', status: 'Pending' },
    { id: 9, room: 'Pioneer', status: 'Declined' },
    { id: 10, room: 'Alumni', status: 'Accepted' },
    { id: 11, room: 'Guest House', status: 'Pending' },
    { id: 12, room: 'Pioneer', status: 'Declined' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContainer}>
      <View style={styles.container}>
        {/* Page Title */}
        <Text style={styles.title}>Check out our rooms</Text>

        {/* Alumni Button with Background Image */}
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/alumni')} // Use router.push to navigate to Alumni screen
        >
          <ImageBackground
            source={require('../pictures/room.webp')} // Add the image as background
            style={styles.imageBackground}
            imageStyle={styles.imageStyle} // Optional: to style the image itself (e.g., rounded corners)
          >
            <Text style={styles.buttonText}>Alumni</Text>
          </ImageBackground>
        </TouchableOpacity>

        {/* Guest House Button with Background Image */}
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/guesthouse')} // Use router.push to navigate to Guest House screen
        >
          <ImageBackground
            source={require('../pictures/guesthouse.jpg')} // Add the image as background
            style={styles.imageBackground}
            imageStyle={styles.imageStyle} // Optional: to style the image itself
          >
            <Text style={styles.buttonText}>Guest House</Text>
          </ImageBackground>
        </TouchableOpacity>

        {/* Pioneer Button with Background Image */}
        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/pioneer')} // Use router.push to navigate to Pioneer screen
        >
          <ImageBackground
            source={require('../pictures/pioneer.jpg')} // Add the image as background
            style={styles.imageBackground}
            imageStyle={styles.imageStyle} // Optional: to style the image itself
          >
            <Text style={styles.buttonText}>Pioneer</Text>
          </ImageBackground>
        </TouchableOpacity>

        {/* Notifications Section */}
        <View style={styles.tableContainer}>
          {/* Notifications Header */}
          <Text style={styles.notificationsTitle}>Notifications</Text>

          {/* Scrollable Table Rows */}
          <ScrollView style={styles.scrollView}>
            {requests.map((request) => (
              <View key={request.id} style={styles.tableRow}>
                <Text style={styles.tableCell}>{request.room}</Text>
                <Text
                  style={[
                    styles.tableCell,
                    request.status === 'Accepted' ? styles.acceptedStatus : request.status === 'Declined' ? styles.declinedStatus : styles.pendingStatus,
                  ]}
                >
                  {request.status}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1, // Makes the ScrollView take up the whole screen and be scrollable
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
    width: '100%',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'left',
    alignSelf: 'flex-start',
    fontFamily: 'Roboto',
  },
  categoryButton: {
    width: '100%',
    height: 150, // Set a fixed height for the button
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden', // Ensure the image doesn't go outside the button's border
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'center', // Center the text vertically
    alignItems: 'center', // Center the text horizontally
  },
  imageStyle: {
    opacity: 0.8, // Adjust image opacity to make text more visible
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Add semi-transparent background to text for better visibility
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  tableContainer: {
    marginTop: 20,
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F8F8F8',
  },
  notificationsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'left',
  },
  scrollView: {
    maxHeight: 200, // Set a maximum height for the scrollable area inside the table
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    textAlign: 'center', // Align text center for consistency
  },
  acceptedStatus: {
    color: 'green',
    fontWeight: 'bold',
  },
  declinedStatus: {
    color: 'red',
    fontWeight: 'bold',
  },
  pendingStatus: {
    color: 'orange',
    fontWeight: 'bold',
  },
});

export default Home;
