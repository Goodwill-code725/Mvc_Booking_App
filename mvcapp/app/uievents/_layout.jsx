import { Stack, useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export default function UiEventsLayout() {
  const router = useRouter();

  const handleReturn = () => {
    if (router.canGoBack()) {
      router.back();
    } 
  };

  const ReturnButton = () => (
    <TouchableOpacity onPress={handleReturn} style={{ paddingHorizontal: 10 }}>
      <Icon name="arrow-left" size={20} color="#00004d" />
    </TouchableOpacity>
  );

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitleVisible: false,
        headerLeft: () => <ReturnButton />,
      }}
    >
      <Stack.Screen name="accrecovery" options={{ title: "Account Recovery" }} />
      <Stack.Screen name="assignroom" options={{ title: "Assign Room" }} />
      <Stack.Screen name="createaccount" options={{ title: "Create Account" }} />
      <Stack.Screen name="createbooking" options={{ title: "Create Booking" }} />
      <Stack.Screen name="monthlyreport" options={{ title: "Monthly Report" }} />
      <Stack.Screen name="roomavail" options={{ title: "Room Availability" }} />
      <Stack.Screen name="roomstatus" options={{ title: "Room Status" }} />
      <Stack.Screen name="rqresponse" options={{ title: "Request Response" }} />
      <Stack.Screen name="viewhistory" options={{ title: "View History" }} />
      <Stack.Screen name="viewrequest" options={{ title: "View Request" }} />
    </Stack>
  );
}