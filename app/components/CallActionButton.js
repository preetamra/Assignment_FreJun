import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const CallActionButton = ({
  onPress,
  iconName,
  backgroundColor,
  iconColor = '#fff',
  isToggled = false, // To handle different styles for active states
}) => {
  const buttonStyle = [
    styles.button,
    { backgroundColor },
    isToggled && styles.toggledButton, // Apply toggled style if active
  ];

  return (
    <TouchableOpacity onPress={onPress}>
      <View style={buttonStyle}>
        <MaterialIcons name={iconName} size={30} color={isToggled ? '#333' : iconColor} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  toggledButton: {
    backgroundColor: '#fff', // White background when toggled
  },
});

export default CallActionButton;