import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import Constants from 'expo-constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useAuth } from '../../context/authContext';

const STATUS_CONFIG = {
  Pending: { color: '#CEB657', bg: '#FCEFCB', icon: 'bell' },
  Accepted: { color: '#1E8E3E', bg: '#DCEFE1', icon: 'home' },
  Approved: { color: '#1E8E3E', bg: '#DCEFE1', icon: 'home' },
  Declined: { color: '#D93025', bg: '#FBE3E1', icon: 'bell' },
};

const Notif = () => {
  const { apiUrl } = Constants.expoConfig.extra;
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
        setError('Failed to load notifications');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [apiUrl, userId]);

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const renderItem = (request) => {
    const config = STATUS_CONFIG[request.status] || STATUS_CONFIG.Pending;
    return (
      <TouchableOpacity key={request.id} style={styles.card} activeOpacity={0.7}>
        <View style={[styles.iconCircle, { backgroundColor: config.bg }]}>
          <FontAwesome name={config.icon} size={20} color={config.color} />
        </View>

        <View style={styles.cardTextGroup}>
          <Text style={styles.cardTitle}>Room Request:</Text>
          <Text style={styles.cardSubtitle}>{request.houseName}</Text>
        </View>

        <View style={styles.cardRight}>
          <Text style={styles.cardTime}>{formatTime(request.createdAt)}</Text>
          <Text style={[styles.cardStatus, { color: config.color }]}>{request.status}</Text>
        </View>

        <FontAwesome name="chevron-right" size={16} color="#c0c0c0" style={styles.chevron} />
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      ) : error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : requests.length > 0 ? (
        requests.map(renderItem)
      ) : (
        <Text style={styles.emptyText}>No notifications yet</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  cardTextGroup: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  cardSubtitle: {
    fontSize: 15,
    color: '#1a1a1a',
    marginTop: 2,
  },
  cardRight: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  cardTime: {
    fontSize: 13,
    color: '#7a7a7a',
  },
  cardStatus: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
  chevron: {
    marginLeft: 2,
  },
  loaderContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  errorText: {
    color: '#D93025',
    textAlign: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: '#7a7a7a',
    textAlign: 'center',
    marginTop: 40,
  },
});

export default Notif;