import messaging from '@react-native-firebase/messaging';
import notifee, { EventType, AndroidImportance } from '@notifee/react-native';
import { store } from '../store/store';
import { startInboundCall, acceptCall, endCallAndLog } from '../store/slices/callSlice';
import { navigate } from './NavigationService'; // We will create this service next

// --- STEP 1: BACKGROUND HANDLER ---
// This handler is called when a notification is received while the app is in the background or quit.
export const setupBackgroundMessageHandler = () => {
  messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('Message handled in the background!', remoteMessage);
    if (remoteMessage.data && remoteMessage.data.type === 'incoming_call') {
      const { callerName, callerNumber } = remoteMessage.data;
      const callData = { name: callerName, number: callerNumber };

      // Dispatch action to start the ringtone and set the incoming call state
      store.dispatch(startInboundCall(callData));
      
      // Display the incoming call notification
      await displayIncomingCallNotification(callData);
    }
  });
};

// --- STEP 2: NOTIFICATION DISPLAY ---
// Uses Notifee to show a local notification for the incoming call.
const displayIncomingCallNotification = async (callData) => {
  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'incoming-calls',
    name: 'Incoming Call Notifications',
    importance: AndroidImportance.HIGH,
    sound: 'ringtone', // You might need to configure this sound file in your native projects
  });

  // Display a notification
  await notifee.displayNotification({
    title: 'Incoming Call',
    body: `${callData.name} is calling...`,
    data: {
      type: 'incoming_call',
      ...callData,
    },
    android: {
      channelId,
      importance: AndroidImportance.HIGH,
      pressAction: {
        id: 'default', // This is the action when the user taps the notification body
      },
      actions: [
        {
          title: 'Decline',
          pressAction: { id: 'decline' },
        },
        {
          title: 'Answer',
          pressAction: { id: 'answer' },
        },
      ],
      // For a more native "heads-up" display
      fullScreenAction: {
        id: 'default',
      },
    },
    ios: {
      sound: 'default', // or a custom sound file
      // On iOS, actions are handled via categories
      categoryId: 'incoming-call',
    }
  });

  // On iOS, categories define the actions
  await notifee.setNotificationCategories([
    {
      id: 'incoming-call',
      actions: [
        { id: 'decline', title: 'Decline' },
        { id: 'answer', title: 'Answer' },
      ],
    },
  ]);
};


// --- STEP 3: EVENT HANDLERS ---
// Handles user interactions with notifications (taps, button presses).
export const setupNotificationEventListeners = () => {
  // Fired when the app is in the foreground
  notifee.onForegroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;

    if (type === EventType.PRESS) {
      console.log('User pressed notification in foreground:', notification);
      // Navigate or handle as needed
      if(notification.data?.type === 'incoming_call'){
        navigate('IncommingCall');
      }
    }

    if (type === EventType.ACTION_PRESS && pressAction.id === 'decline') {
      console.log('User declined call from notification');
      store.dispatch(endCallAndLog());
      await notifee.cancelNotification(notification.id);
    }

    if (type === EventType.ACTION_PRESS && pressAction.id === 'answer') {
        console.log('User answered call from notification');
        store.dispatch(acceptCall());
        navigate('Calling');
        await notifee.cancelNotification(notification.id);
    }
  });

  // Fired when the app is in the background
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;
    console.log('Notification event in the background:', type, detail);

    if (type === EventType.PRESS) {
        // This is handled by getInitialNotification or onNotificationOpenedApp
        // to launch the app correctly. The navigation will happen in App.js.
        console.log('User pressed notification body in background');
    }
    
    if (type === EventType.ACTION_PRESS && pressAction.id === 'decline') {
      store.dispatch(endCallAndLog());
      await notifee.cancelNotification(notification.id);
    }

    if (type === EventType.ACTION_PRESS && pressAction.id === 'answer') {
        store.dispatch(acceptCall());
        // Note: Direct navigation from here isn't reliable. The app launch logic
        // in App.js will handle navigating to the 'Calling' screen.
    }
  });
};