import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import React from 'react';
import { useRouter } from 'expo-router';

const Home = () => {
  const router = useRouter();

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
        <Text style={styles.title}>Check out our rooms</Text>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/alumni')}
        >
          <ImageBackground
            source={require('../pictures/room.webp')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Alumni</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/guesthouse')}
        >
          <ImageBackground
            source={require('../pictures/guesthouse.jpg')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Guest House</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.categoryButton}
          onPress={() => router.push('/Viewrooms/pioneer')}
        >
          <ImageBackground
            source={require('../pictures/pioneer.jpg')}
            style={styles.imageBackground}
            imageStyle={styles.imageStyle}
          >
            <Text style={styles.buttonText}>Pioneer</Text>
          </ImageBackground>
        </TouchableOpacity>

        <View style={styles.tableSection}>
          <Text style={styles.notificationsTitle}>Notifications</Text>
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

        <TouchableOpacity style={styles.checkRequestButton} onPress={() => router.push('/uievents/rqresponse')}>
  <Text style={styles.checkRequestButtonText}>Check Request</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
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
    height: 150,
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageStyle: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  tableSection: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F8F8F8',
    marginTop: 20,
  },
  notificationsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'left',
  },
  scrollView: {
    maxHeight: 200,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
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
  checkRequestButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 4,
    marginTop: 20,
    alignSelf: 'center',
  },
  checkRequestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Home;
