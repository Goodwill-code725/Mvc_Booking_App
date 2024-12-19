import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';  // Import expo-constants

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isModalVisible, setModalVisible] = useState(false); // Modal visibility state
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [createError, setCreateError] = useState('');
  const router = useRouter();

  // Fetch BASE_URL from expo-constants
  const { apiUrl } = Constants.expoConfig.extra;

  // Function to handle user login
  const handleLogin = async () => {
    try {
      const response = await fetch(`${apiUrl}/login`, { // Use apiUrl from expo-constants
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Email not register yet?');
      }

      const data = await response.json();
      await AsyncStorage.setItem('userId', data.userId.toString());
      router.push('/(tabs)/home');
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    }
  };

  // Function to handle account creation
  const handleCreateAccount = async () => {
    if (newPassword !== confirmPassword) {
      setCreateError('Passwords do not match.');
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/login`, { // Use apiUrl from expo-constants
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: newUsername, password: newPassword }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Account creation failed. Please try again.');
      }

      setModalVisible(false); // Close modal on success
      setNewUsername('');
      setNewPassword('');
      setConfirmPassword('');
      setCreateError('');
    } catch (err) {
      setCreateError(err.message || 'An error occurred. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require('./pictures/Picture1.jpg')} style={styles.logo} />
      <Text style={styles.title}>Login</Text>

      {/* Error Message */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Username Input */}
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

      {/* Password Input */}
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

      {/* Row Container */}
      <View style={styles.rowContainer}>
        {/* Remember Me */}
        <View style={styles.checkboxContainer}>
          <TouchableOpacity
            onPress={() => setRememberMe(!rememberMe)}
            style={[styles.checkbox, rememberMe && styles.checkedCheckbox]}
          >
            {rememberMe && <Text style={styles.checkmark}>✔</Text>}
          </TouchableOpacity>
          <Text style={styles.checkboxLabel}>Remember Me</Text>
        </View>
        {/* Admin Login */}
        <TouchableOpacity onPress={() => router.push('/adminlogin')}>
          <Text style={styles.adminButtonText}>Admin Login</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>

      {/* Create Account Button */}
      <TouchableOpacity
        style={[styles.loginButton, { backgroundColor: '#28a745', marginTop: 10 }]}
        onPress={() => router.push('/uievents/createaccount')}
      >
        <Text style={styles.loginButtonText}>Create Account</Text>
      </TouchableOpacity>



      {/* Can't Sign-in? Button */}
          <TouchableOpacity onPress={() => console.log("Can't sign-in clicked!")}>
            <Text style={styles.cantSignInText}>Can't Sign-in?</Text>
          </TouchableOpacity>

      {/* Create Account Modal */}
      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Create Account</Text>
            {createError ? <Text style={styles.error}>{createError}</Text> : null}
            <TextInput
              style={styles.input}
              placeholder="Username"
              value={newUsername}
              onChangeText={setNewUsername}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={newPassword}
              onChangeText={setNewPassword}
            />
            <TextInput
              style={styles.input}
              placeholder="Confirm Password"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={handleCreateAccount} style={[styles.loginButton, { width: '45%' }]}>
                <Text style={styles.loginButtonText}>Submit</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={[styles.loginButton, { backgroundColor: '#dc3545', width: '45%' }]}
              >
                <Text style={styles.loginButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  cantSignInText: {
    color: '#007BFF', // Blue color for emphasis
    fontSize: 16, // Adjust font size
    textAlign: 'center', // Center the text
    marginTop: 10, // Add spacing
    textDecorationLine: 'underline', // Underline the text for emphasis
  },
  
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

