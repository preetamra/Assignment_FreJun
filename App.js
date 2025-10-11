import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PermissionsAndroid, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import messaging from '@react-native-firebase/messaging';

import { store } from './app/store/store';
import audioService from './app/services/audioService';
import { loadCallLogs } from './app/store/slices/callLogSlice';
import { startInboundCall } from './app/store/slices/callSlice';

// Import all screens
import ContactScreen from './app/screens/ContactScreen';
import CallingScreen from './app/screens/CallingScreen';
import IncommingCallScreen from './app/screens/IncommingCallScreen';
import CallLogScreen from './app/screens/CallLogScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- Main App Interface with Bottom Tabs ---
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = route.name === 'Contacts' ? 'people-outline' : 'history';
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Contacts" component={ContactScreen} />
      <Tab.Screen name="History" component={CallLogScreen} />
    </Tab.Navigator>
  );
}

// --- Main App Component ---
export default function App() {
    const navigationRef = React.createRef();

    useEffect(() => {
        // --- Setup function to run on app start ---
        const setupApp = async () => {
            // 1. Request Permissions
            if (Platform.OS === 'android') {
                await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
            } else {
                await messaging().requestPermission();
            }

            // 2. Get FCM Token for testing
            const fcmToken = await messaging().getToken();
            console.log("Your FCM Token is:", fcmToken);

            // 3. Load initial app data
            audioService.loadSounds();
            store.dispatch(loadCallLogs());

            // 4. Listen for FOREGROUND messages
            const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
                console.log('A new FCM message arrived in FOREGROUND!', remoteMessage);
                if (remoteMessage.data && remoteMessage.data.type === 'incoming_call') {
                    const { callerName, callerNumber } = remoteMessage.data;
                    store.dispatch(startInboundCall({ name: callerName, number: callerNumber }));
                    // Since the app is open, navigate directly to the incoming call screen
                    navigationRef.current?.navigate('IncommingCall');
                }
            });
            
            // 5. Check if the app was opened from a QUIT state by a notification
            const initialNotification = await messaging().getInitialNotification();
            if (initialNotification) {
                console.log('App opened from QUIT state by notification:', initialNotification.data);
                if (initialNotification.data.type === 'incoming_call') {
                    // The background handler already set the state, so we just need to navigate.
                    navigationRef.current?.navigate('IncommingCall');
                }
            }

            // 6. Listen for when the app is opened from a BACKGROUND state by a notification
            const unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(remoteMessage => {
                console.log('App opened from BACKGROUND state by notification:', remoteMessage.data);
                if (remoteMessage.data.type === 'incoming_call') {
                    // The background handler already set the state, so we just need to navigate.
                    navigationRef.current?.navigate('IncommingCall');
                }
            });

            // 7. Cleanup listeners on unmount
            return () => {
                unsubscribeOnMessage();
                unsubscribeOnNotificationOpened();
                audioService.unloadSounds();
            };
        };

        setupApp();
    }, []);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Provider store={store}>
                <NavigationContainer ref={navigationRef}>
                    <Stack.Navigator screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="Main" component={MainTabs} />
                        <Stack.Screen name="Calling" component={CallingScreen} />
                        <Stack.Screen name="IncommingCall" component={IncommingCallScreen} />
                    </Stack.Navigator>
                </NavigationContainer>
            </Provider>
        </GestureHandlerRootView>
    );
}