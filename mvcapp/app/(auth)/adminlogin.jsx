import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

export default function AdminLoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { apiUrl } = Constants.expoConfig.extra;

  const handleLogout = () => {
    router.push('/'); // Navigate back to the root (index.jsx)

  };

  const handleAdminLogin = async () => {
    try {
      console.log("Admin logging in with:", { username, password });

      const response = await fetch(`${apiUrl}/AdminLogin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const adminId = data.adminId; // Assume adminId is returned
        console.log('Admin ID:', adminId);

        // Store adminId in AsyncStorage
        await AsyncStorage.setItem('adminId', adminId.toString());

        // Log to confirm AsyncStorage has the adminId
        console.log('Admin ID saved:', adminId); // This line for debugging

        // Navigate to the admin dashboard
        router.push('/admintabs/admindashb');
      } else {
        // Check if the API sends a custom message or use a default message
        const errorMessage = data.message || 'Admin login failed. Please try again.';
        console.log('Login failed with message:', errorMessage); // Debugging
        setError(errorMessage); // Set the error message to display
      }
    } catch (err) {
      console.error('Login error:', err); // Detailed error log
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={require('../pictures/Picture1.jpg')} style={styles.logo} />
      <Text style={styles.title}>Admin Login</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.label}>Username</Text>
      <View style={styles.inputContainer}>
        <FontAwesome name="user" size={20} color="#999" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Enter admin username"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      <Text style={styles.label}>Password</Text>
      <View style={styles.inputContainer}>
        <FontAwesome name="lock" size={20} color="#999" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Enter admin password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={handleAdminLogin}
      >
        <Text style={styles.loginButtonText}>Login as Admin</Text>
      </TouchableOpacity>

      {/* Back to Home Button */}
      <TouchableOpacity
        style={styles.backToIndexButton}
        onPress={handleLogout}
      >
        <Text style={styles.backToIndexText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#213a57', // Set background color
  },
  logo: {
    width: 150,  // Adjust this value to make the logo smaller
    height: 150, // Adjust this value to make the logo smaller
    marginBottom: 20, // Optional: Adjust the space below the logo
    resizeMode: 'contain', // Keeps the aspect ratio intact
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff', // Title text color
  },
  label: {
    fontSize: 16,
    color: '#fff', // Label text color
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 40,
    paddingLeft: 10,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 20,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
  error: {
    color: 'red',
    fontSize: 14,
    marginBottom: 15,
  },
  backToIndexButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center',
  },
  backToIndexText: {
    color: '#fff',
    fontSize: 18,
  },
});
