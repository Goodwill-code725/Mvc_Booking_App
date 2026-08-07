import { Stack } from 'expo-router';

export default function ViewroomsLayout() {
  return (
    <Stack  screenOptions={{ headerShown: true }}>
      <Stack.Screen name="alumni" options={{ title: 'Alumni' }} />
      <Stack.Screen name="guesthouse" options={{ title: 'Guesthouse' }} />
      <Stack.Screen name="pioneer" options={{ title: 'Pioneer' }} />
    </Stack>
  );
}