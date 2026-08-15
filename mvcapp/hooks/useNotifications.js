import { useEffect, useState, useCallback, useRef } from 'react';
import { AppState } from 'react-native';
import Constants from 'expo-constants';
import { useAuth } from '../context/authContext';

export function useNotifications(pollInterval = 30000) {
  const { apiUrl } = Constants.expoConfig.extra;
  const { userId } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const appState = useRef(AppState.currentState);

  const fetchNotifications = useCallback(async () => {
    if (!userId) return;
    try {
      const res = await fetch(`${apiUrl}/mvcapp/notifications/${userId}`);
      if (!res.ok) throw new Error('Failed to fetch notifications');
      const data = await res.json();
      setNotifications(data);
      setUnreadCount(data.filter((n) => !n.isRead).length);
      setError(null);
    } catch (err) {
      console.error('Notification fetch error:', err.message);
      setError('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  }, [apiUrl, userId]);

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      if (appState.current === 'active') {
        fetchNotifications();
      }
    }, pollInterval);

    const subscription = AppState.addEventListener('change', (nextState) => {
      // Refresh immediately when the app comes back to foreground
      if (appState.current.match(/inactive|background/) && nextState === 'active') {
        fetchNotifications();
      }
      appState.current = nextState;
    });

    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, [fetchNotifications, pollInterval]);

  const markAsRead = async (id) => {
    // Optimistic update
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));

    try {
      const res = await fetch(`${apiUrl}/mvcapp/notifications/${id}/read`, {
        method: 'PATCH',
      });
      if (!res.ok) throw new Error('Failed to mark as read');
    } catch (err) {
      console.error('Mark as read error:', err.message);
      // Roll back on failure
      fetchNotifications();
    }
  };

  const markAllAsRead = async () => {
    if (!userId) return;
    const previous = notifications;
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);

    try {
      const res = await fetch(`${apiUrl}/mvcapp/notifications/${userId}/read-all`, {
        method: 'PATCH',
      });
      if (!res.ok) throw new Error('Failed to mark all as read');
    } catch (err) {
      console.error('Mark all as read error:', err.message);
      setNotifications(previous);
      fetchNotifications();
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    refetch: fetchNotifications,
  };
}