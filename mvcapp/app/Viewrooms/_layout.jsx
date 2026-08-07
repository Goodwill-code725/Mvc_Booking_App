// Viewrooms/_layout.jsx
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function ViewroomsLayout() {
  const router = useRouter();

  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="alumni"
        options={{
          title: 'Alumni',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ paddingHorizontal: 10 }}>
              <FontAwesome name="arrow-left" size={22} color="#007bff" />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="guesthouse"
        options={{
          title: 'Guesthouse',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ paddingHorizontal: 10 }}>
              <FontAwesome name="arrow-left" size={22} color="#007bff" />
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="pioneer"
        options={{
          title: 'Pioneer',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ paddingHorizontal: 10 }}>
              <FontAwesome name="arrow-left" size={22} color="#007bff" />
            </TouchableOpacity>
          ),
        }}
      />
    </Stack>
  );
}