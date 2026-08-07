import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUserId = async () => {
      try {
        const storedUserId = await AsyncStorage.getItem('userId');
        setUserId(storedUserId); // null if not logged in
      } catch (err) {
        console.error('Failed to load userId:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserId();
  }, []);

  // Call this from anywhere (e.g. after login, or on logout)
  const updateUserId = async (id) => {
    if (id) {
      await AsyncStorage.setItem('userId', id);
    } else {
      await AsyncStorage.removeItem('userId');
    }
    setUserId(id);
  };

  return (
    <AuthContext.Provider value={{ userId, isLoading, updateUserId }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);