import { useState, useEffect, useRef, createRef } from 'react';
import { useDispatch } from 'react-redux';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { startInboundCall } from '../store/slices/callSlice';

// This is a global navigator ref, which allows us to navigate from outside a component
// This is essential for handling notifications when the app is in the background
export const navigationRef = createRef();

function navigate(name, params) {
  navigationRef.current?.navigate(name, params);
}

// --- Notification Handler Configuration ---
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export const usePushNotifications = () => {
  const [expoPushToken, setExpoPushToken] = useState('');
  const notificationListener = useRef();
  const responseListener = useRef();
  const dispatch = useDispatch();

  async function registerForPushNotificationsAsync() {
    let token;

    if (!Device.isDevice) {
      alert('Must use physical device for Push Notifications');
      return;
    }
    console.log('4');

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('Failed to get push token for push notification!');
      return;
    }


    const toke = (await Notifications.getDevicePushTokenAsync()).data;
    
    // For Android, set up a notification channel
    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  }

  useEffect(() => {

    registerForPushNotificationsAsync().then(token => {
      console.log('Push Notification Token:', token);
      return setExpoPushToken(token)
    });

    // --- Listener for when a notification is received while the app is foregrounded ---
    notificationListener.current = Notifications.addNotificationReceivedListener(notification => {
      const { callerName, callerNumber } = notification.request.content.data;
      if (callerName && callerNumber) {
        // Dispatch the action to start an inbound call
        dispatch(startInboundCall({ name: callerName, number: callerNumber }));
        // Navigate to the incoming call screen
        navigate('IncommingCall');
      }
    });

    // --- Listener for when a user taps on a notification ---
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const { callerName, callerNumber } = response.notification.request.content.data;
      if (callerName && callerNumber) {
        // Dispatch the action to start an inbound call
        dispatch(startInboundCall({ name: callerName, number: callerNumber }));
        // Navigate to the incoming call screen
        navigate('IncommingCall');
      }
    });

    // --- Cleanup function to remove listeners ---
    return () => {
      Notifications.removeNotificationSubscription(notificationListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  return { expoPushToken };
};