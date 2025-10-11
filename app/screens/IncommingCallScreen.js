import React, { useEffect } from 'react'; // <-- Import useEffect
import { View, Text, StyleSheet, Dimensions, Vibration } from 'react-native'; // <-- 1. IMPORT Vibration
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { acceptCall, endCallAndLog } from '../store/slices/callSlice';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolateColor,
} from 'react-native-reanimated';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics'; // <-- 1. IMPORT HAPTICS

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_RANGE = SCREEN_WIDTH * 0.3;
const THRESHOLD = SWIPE_RANGE * 0.7;

const IncomingCallScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { callData } = useSelector((state) => state.call);
  const translateX = useSharedValue(0);

// --- 2. REPLACE HAPTICS LOGIC WITH CUSTOM VIBRATION ---
useEffect(() => {
    // Define a strong, repeating vibration pattern.
    // Vibrate for 1s, wait for 0.5s, vibrate for 1s, wait for 0.5s, etc.
    const ONE_SECOND_IN_MS = 1000;
    const PATTERN = [
      ONE_SECOND_IN_MS,
      500,
      ONE_SECOND_IN_MS,
      500,
    ];

    // Start the repeating vibration
    Vibration.vibrate(PATTERN, true);

    // The cleanup function is called when the component unmounts.
    // This is where we stop the vibration.
    return () => {
      Vibration.cancel();
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  const handleAcceptCall = () => {
    dispatch(acceptCall());
    navigation.replace('Calling');
  };

  const handleRejectCall = () => {
    dispatch(endCallAndLog());
    navigation.goBack();
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = Math.max(-SWIPE_RANGE, Math.min(SWIPE_RANGE, event.translationX));
    })
    .onEnd(() => {
      if (translateX.value > THRESHOLD) {
        translateX.value = withSpring(SWIPE_RANGE, {}, () => runOnJS(handleAcceptCall)());
      } else if (translateX.value < -THRESHOLD) {
        translateX.value = withSpring(-SWIPE_RANGE, {}, () => runOnJS(handleRejectCall)());
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedHandleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    backgroundColor: interpolateColor(
      translateX.value,
      [-SWIPE_RANGE, 0, SWIPE_RANGE],
      ['#e74c3c', '#2ecc71', '#2ecc71']
    ),
  }));

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + (Math.abs(translateX.value) / SWIPE_RANGE) * 0.7,
  }));

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map((n) => n[0]).join('').toUpperCase();
  };

  if (!callData) return null;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.callerInfoContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(callData.name)}</Text>
        </View>
        <Text style={styles.callerName}>{callData.name}</Text>
        <Text style={styles.callType}>Incoming mobile call...</Text>
      </View>

      <View style={styles.gestureWrapper}>
        <Animated.View style={[styles.gestureContainer, animatedContainerStyle]}>
          <View style={styles.iconContainer}>
            <MaterialIcons name="call-end" size={32} color="#e74c3c" />
          </View>
          <View style={[styles.iconContainer, { marginLeft: 'auto' }]}>
            <MaterialIcons name="call" size={32} color="#2ecc71" />
          </View>
        </Animated.View>
        <GestureDetector gesture={panGesture}>
          <Animated.View style={[styles.handle, animatedHandleStyle]}>
            <MaterialIcons name="phone-in-talk" size={35} color="#fff" />
          </Animated.View>
        </GestureDetector>
        <Text style={styles.hintText}>Swipe left to reject, right to accept</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    callerInfoContainer: {
        alignItems: 'center',
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    avatarText: {
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
    },
    callerName: {
        fontSize: 28,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    callType: {
        fontSize: 18,
        color: '#bdc3c7',
    },
    gestureWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 90,
    },
    gestureContainer: {
        width: SCREEN_WIDTH * 0.75,
        height: 70,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
    },
    iconContainer: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    handle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#2ecc71',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 8,
    },
    hintText: {
        marginTop: 20,
        color: '#bdc3c7',
        fontSize: 14,
        textAlign: 'center',
        position: 'absolute',
        bottom: -30,
    },
});

export default IncomingCallScreen;