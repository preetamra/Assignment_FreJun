import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const formatDuration = (seconds) => {
  if (seconds === 0) return null; // Don't show duration if 0s
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}m ${secs}s`;
};

const formatTimestamp = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const LogCard = ({ log }) => {
  const getIcon = () => {
    if (log.type === 'missed') {
      return { name: 'call-missed', color: '#e74c3c' };
    }
    if (log.type === 'incoming') {
      return { name: 'call-received', color: '#2ecc71' };
    }
    // Default to 'outgoing'
    return { name: 'call-made', color: '#3498db' };
  };

  const icon = getIcon();
  const durationText = formatDuration(log.duration);

  return (
    <View style={styles.cardContainer}>
      <MaterialIcons name={icon.name} size={24} color={icon.color} style={styles.icon} />
      <View style={styles.infoContainer}>
        <Text style={[styles.name, log.type === 'missed' && styles.missedCallName]}>
          {log.name}
        </Text>
        <Text style={styles.number}>
          {log.type.charAt(0).toUpperCase() + log.type.slice(1)} Call
        </Text>
      </View>
      <View style={styles.timeContainer}>
        {durationText && <Text style={styles.duration}>{durationText}</Text>}
        <Text style={styles.timestamp}>{formatTimestamp(log.timestamp)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  icon: {
    marginRight: 15,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
  },
  missedCallName: {
    color: '#e74c3c', // Highlight missed calls
  },
  number: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  duration: {
    fontSize: 14,
    color: '#888',
  },
  timestamp: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },
});

export default React.memo(LogCard);