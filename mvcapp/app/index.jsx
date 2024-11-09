import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState(""); // Initialize userId to null
  const router = useRouter();

  // Function to handle user login
  const handleLogin = async () => {
    try {
      console.log("Logging in with:", { username, password });
      const response = await fetch('http://192.168.100.67:4000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        const userId = data.userId; // Extract userId from response
        console.log('User ID:', userId); // Log userId for debugging
        
        // Store userId in AsyncStorage
        await AsyncStorage.setItem('userId', userId.toString()); // Convert to string before storing

        // Navigate to the home screen
        router.push('/(tabs)/home');
      } else {
        setError(data.message || 'Login failed. Please try again.'); // Display error message
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.'); // Handle other errors
    }
  };

  const handleAdminLogin = () => {
    // Navigate to the "adminlogin" screen
    router.push('/adminlogin');  
  };

  return (
    <View style={styles.container}>
      {/* Logo Image */}
      <Image source={require('./pictures/Picture1.jpg')} style={styles.logo} />
      <Text style={styles.title}>Login</Text>

      {/* Error Message */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Username Field with Label and Icon */}
      <Text style={styles.label}>Email</Text>
      <View style={styles.inputContainer}>
        <FontAwesome name="user" size={20} color="#999" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
      </View>

      {/* Password Field with Label and Icon */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputContainer}>
        <FontAwesome name="lock" size={20} color="#999" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry 
        />
      </View>

      {/* Remember Me Checkbox and Admin Login on the Same Row */}
      <View style={styles.rowContainer}>
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            onPress={() => setRememberMe(!rememberMe)}
            style={[styles.checkbox, rememberMe && styles.checkedCheckbox]}
          >
            {rememberMe && <Text style={styles.checkmark}>✔</Text>}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>Remember Me</Text>
        </View>
        
        {/* Admin Login Button (Text Only) */}
        <TouchableOpacity onPress={handleAdminLogin} style={styles.adminButton}>
          <Text style={styles.adminButtonText}>Admin Login</Text>
        </TouchableOpacity>
      </View>

      {/* Custom Login Button */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={handleLogin}
      >
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#213a57',
  },
  logo: {
    width: 100,   // Adjust width
    height: 100,  // Adjust height
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  error: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    color: '#fff',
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
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Align items to the left and right edges
    marginBottom: 20,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCheckbox: {
    backgroundColor: '#28a745', // Checked checkbox color
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
  },
  checkboxLabel: {
    color: '#fff',
  },
  adminButton: {
    paddingHorizontal: 10,
  },
  adminButtonText: {
    color: '#007BFF', // Text color for emphasis
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#007BFF', // Same color as the "Alumni" button
    paddingVertical: 15, // Adjust padding for height
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: 'center',
    width: '90%',
    alignSelf: 'center', // Center the button horizontally
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 20, // Font size for emphasis
    fontWeight: '600',
  },
});

