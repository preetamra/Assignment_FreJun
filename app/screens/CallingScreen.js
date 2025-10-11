import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import {
  setCallStatus,
  endCallAndLog, // <-- IMPORT THE NEW THUNK
  toggleMute,
  toggleSpeaker,
  setCallDuration,
} from '../store/slices/callSlice';
import CallActionButton from '../components/CallActionButton';
import { useNavigation } from '@react-navigation/native';

const CallScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { callData, status, isMuted, isSpeakerOn, callDuration } = useSelector(
    (state) => state.call
  );

  useEffect(() => {
    if (status === 'Connecting') {
      const connectingTimer = setTimeout(() => {
        dispatch(setCallStatus('Ongoing'));
      }, 2000);
      return () => clearTimeout(connectingTimer);
    }
  }, [status, dispatch]);

  useEffect(() => {
    if (status === 'Ongoing') {
      const durationInterval = setInterval(() => {
        dispatch(setCallDuration(callDuration + 1));
      }, 1000);
      return () => clearInterval(durationInterval);
    }
  }, [status, callDuration, dispatch]);

  const handleEndCall = () => {
    // Dispatch the thunk to handle logging and state reset
    dispatch(endCallAndLog());
    // Navigate back with a slight delay for the sound to play
    setTimeout(() => {
      navigation.goBack();
    }, 200);
  };

  const handleToggleMute = () => {
    dispatch(toggleMute());
  };

  const handleToggleSpeaker = () => {
    dispatch(toggleSpeaker());
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  };

  const getInitials = (name) => {
    if (!name) return '';
    return name.split(' ').map((n) => n[0]).join('').toUpperCase();
  };

  if (!callData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>No call data available.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(callData.name)}</Text>
        </View>
        <Text style={styles.contactName}>{callData.name}</Text>
        <Text style={styles.statusText}>
          {status === 'Ongoing' ? formatDuration(callDuration) : status}
        </Text>
      </View>
      <View style={styles.controlsContainer}>
        <CallActionButton
          onPress={handleToggleMute}
          iconName={isMuted ? 'mic-off' : 'mic'}
          backgroundColor="#555"
          isToggled={isMuted}
        />
        <CallActionButton
          onPress={handleToggleSpeaker}
          iconName={isSpeakerOn ? 'volume-up' : 'volume-down'}
          backgroundColor="#555"
          isToggled={isSpeakerOn}
        />
      </View>
      <View style={styles.bottomContainer}>
        <CallActionButton
          onPress={handleEndCall}
          iconName="call-end"
          backgroundColor="#e74c3c"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  topContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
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
  contactName: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  statusText: {
    fontSize: 20,
    color: '#bdc3c7',
    textTransform: 'capitalize',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default CallScreen;