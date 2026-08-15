import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import React from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNotifications } from '../../hooks/useNotifications';

const TYPE_CONFIG = {
  booking_status: { color: '#1E8E3E', bg: '#DCEFE1', icon: 'home' },
  reminder: { color: '#CEB657', bg: '#FCEFCB', icon: 'bell' },
  system: { color: '#4A90D9', bg: '#E3EEFB', icon: 'info-circle' },
};

const Notif = () => {
  const { notifications, unreadCount, loading, error, markAsRead, markAllAsRead } = useNotifications();

  const formatTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  };

  const renderItem = (notification) => {
    const config = TYPE_CONFIG[notification.type] || TYPE_CONFIG.system;
    return (
      <TouchableOpacity
        key={notification.id}
        style={[styles.card, !notification.isRead && styles.cardUnread]}
        activeOpacity={0.7}
        onPress={() => !notification.isRead && markAsRead(notification.id)}
      >
        <View style={[styles.iconCircle, { backgroundColor: config.bg }]}>
          <FontAwesome name={config.icon} size={20} color={config.color} />
        </View>

        <View style={styles.cardTextGroup}>
          <Text style={styles.cardTitle}>{notification.title}</Text>
          <Text style={styles.cardSubtitle}>{notification.message}</Text>
        </View>

        <View style={styles.cardRight}>
          <Text style={styles.cardTime}>{formatTime(notification.createdAt)}</Text>
          {!notification.isRead && <View style={styles.unreadDot} />}
        </View>

        <FontAwesome name="chevron-right" size={16} color="#c0c0c0" style={styles.chevron} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {unreadCount > 0 && (
        <View style={styles.headerBar}>
          <Text style={styles.headerText}>{unreadCount} unread</Text>
          <TouchableOpacity onPress={markAllAsRead}>
            <Text style={styles.markAllText}>Mark all as read</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#007bff" />
          </View>
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : notifications.length > 0 ? (
          notifications.map(renderItem)
        ) : (
          <Text style={styles.emptyText}>No notifications yet</Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    flexGrow: 1,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerText: {
    fontSize: 14,
    color: '#555',
    fontWeight: '600',
  },
  markAllText: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '600',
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
  cardUnread: {
    borderLeftWidth: 3,
    borderLeftColor: '#007bff',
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
    fontSize: 14,
    color: '#555',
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
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007bff',
    marginTop: 6,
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