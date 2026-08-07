import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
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
    <View style={styles.card}>
      <Image source={image} style={styles.cardImage} resizeMode="cover" />
      <View style={styles.cardInfo}>
        <View style={styles.cardTextGroup}>
          <Text style={styles.cardTitle}>{title}</Text>
          {subtitle ? <Text style={styles.cardSubtitle}>{subtitle}</Text> : null}
        </View>
        <TouchableOpacity style={styles.cardButton} onPress={onPress}>
          <Text style={styles.cardButtonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={globalStyles.scrollViewContainer}>
      <View style={[globalStyles.container, styles.homeContainer]}>
        <Text style={globalStyles.screenTitle}>Check out our rooms</Text>

        <RoomCard
          image={require('../pictures/room.webp')}
          title="Alumni"
          subtitle="Minimalist Suite"
          buttonLabel="View Details"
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
          buttonLabel="View Details"
          onPress={() => router.push('/Viewrooms/pioneer')}
        />

        <TouchableOpacity style={globalStyles.primaryButton} onPress={() => router.push('/uievents/rqresponse')}>
          <Text style={globalStyles.primaryButtonText}>Check Request</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  homeContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingTop: 40,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 8,
  },
  cardImage: {
    width: '100%',
    height: 180,
  },
  cardInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  cardTextGroup: {
    flexShrink: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#7a7a7a',
    marginTop: 2,
  },
  cardButton: {
    borderWidth: 1.5,
    borderColor: '#0f1f3d',
    borderRadius: 20,
    paddingVertical: 8,
    width: 130,
    alignItems: 'center',
  },
  cardButtonText: {
    color: '#0f1f3d',
    fontWeight: '600',
    fontSize: 14,
  },
  scrollView: {
    maxHeight: 200,
  },
});

export default Home;