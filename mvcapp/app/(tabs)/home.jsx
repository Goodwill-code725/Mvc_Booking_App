import { View, Text, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import globalStyles from '../../styles/globalStyles';
import { useAuth } from '../../context/authContext';

const Home = () => {
  const { apiUrl } = Constants.expoConfig.extra;
  const router = useRouter();
  const { userId } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) return;

    const fetchRequests = async () => {
      try {
        const response = await fetch(`${apiUrl}/mvcapp/Requestsresponse/${userId}`);
        const data = await response.json();
        setRequests(data);
      } catch (err) {
        console.error('Fetch error:', err.message);
        setError('Failed to load request data');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [apiUrl, userId]);

  const RoomCard = ({ image, title, subtitle, buttonLabel, onPress }) => (
    <View style={globalStyles.roomCard}>
      <Image source={image} style={globalStyles.roomCardImage} resizeMode="cover" />
      <View style={globalStyles.roomCardInfo}>
        <View style={globalStyles.roomCardTextGroup}>
          <Text style={globalStyles.roomCardTitle}>{title}</Text>
          {subtitle ? <Text style={globalStyles.roomCardSubtitle}>{subtitle}</Text> : null}
        </View>
        <TouchableOpacity style={globalStyles.roomCardButton} onPress={onPress}>
          <Text style={globalStyles.roomCardButtonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={globalStyles.scrollViewContainer}>
      <View style={[globalStyles.container, globalStyles.homeContainer]}>
        <Text style={globalStyles.screenTitle}>Check out our rooms</Text>

        <RoomCard
          image={require('../pictures/room.webp')}
          title="Alumni"
          subtitle="Minimalist Suite"
          buttonLabel="Book Now"
          onPress={() => router.push('/Viewrooms/alumni')}
        />

        <RoomCard
          image={require('../pictures/guesthouse.jpg')}
          title="Guest House"
          buttonLabel="Book Now"
          onPress={() => router.push('/Viewrooms/guesthouse')}
        />

        <RoomCard
          image={require('../pictures/pioneer.jpg')}
          title="Pioneer"
          buttonLabel="Book Now"
          onPress={() => router.push('/Viewrooms/pioneer')}
        />

        <TouchableOpacity style={globalStyles.primaryButton} onPress={() => router.push('/uievents/rqresponse')}>
          <Text style={globalStyles.primaryButtonText}>Check Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Home;