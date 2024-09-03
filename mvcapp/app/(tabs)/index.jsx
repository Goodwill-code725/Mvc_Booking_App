import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native'; // Import the useNavigation hook

const Home = () => {
  const navigation = useNavigation(); // Initialize the navigation hook

  return (
    <View style={styles.container}>

      {/* Categories */}
      <TouchableOpacity style={styles.categoryButton}>
        <Text style={styles.buttonText}>Alumni</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.categoryButton}>
        <Text style={styles.buttonText}>Guest House</Text>
      </TouchableOpacity>

      {/* Navigation Button */}
      <TouchableOpacity
        style={styles.navigationButton}
        onPress={() => navigation.navigate('login')} // Navigate to the login screen
      >
        <Text style={styles.navigationButtonText}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
    paddingTop: 40, // Padding for top space
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20, // Space between title and buttons
  },
  categoryButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 30, // Larger padding for bigger buttons
    paddingHorizontal: 30,
    borderRadius: 10,
    marginVertical: 10, // Spacing between the buttons
    width: '90%', // Increased width to fill more space
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20, // Larger font size for emphasis
    fontWeight: '600',
  },
  navigationButton: {
    marginTop: 30, // Space between category buttons and navigation button
    backgroundColor: '#28a745',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  navigationButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default Home;
