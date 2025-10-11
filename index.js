import { registerRootComponent } from 'expo';
import messaging from '@react-native-firebase/messaging';
import { store } from './app/store/store';
import { startInboundCall } from './app/store/slices/callSlice';
import App from './App';

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    console.log('Message handled in the background!', remoteMessage);
  
    // Check if the message contains a data payload for an incoming call
    if (remoteMessage.data && remoteMessage.data.type === 'incoming_call') {
      const { callerName, callerNumber } = remoteMessage.data;
      const callData = { name: callerName, number: callerNumber };
  
      // Dispatch the action to set the incoming call state in Redux.
      // This will also trigger the ringtone via the logic in callSlice.js.
      store.dispatch(startInboundCall(callData));
    }
  });

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
