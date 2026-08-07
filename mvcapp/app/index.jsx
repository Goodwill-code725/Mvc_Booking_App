import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/authContext';

export default function Index() {
  const router = useRouter();
  const { userId, isLoading } = useAuth(); // ← no AsyncStorage import needed at all

  useEffect(() => {
    if (isLoading) return; // AuthProvider still checking storage — wait

    if (userId) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/(auth)/login');
    }
  }, [isLoading, userId]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#213a57' }}>
      <ActivityIndicator size="large" color="#fff" />
    </View>
  );
}