import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Correct Expo-compatible icon import

// This screen displays the name and description of a selected move
export default function MoveDescriptionScreen({ route }) {
  // Extract the move object passed via navigation parameters
  const { move } = route.params || {};

  // Fallback UI in case move data is missing or invalid
  if (!move || typeof move !== 'object') {
    return (
      <View style={styles.container}>
        {/* Icon indicating missing or invalid move */}
        <Ionicons name="alert-circle-outline" size={48} color="#FF3B30" style={styles.icon} />
        <Text style={styles.title}>Move not found</Text>
        <Text style={styles.description}>No data available for this move.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Icon to visually represent a basketball move */}
      <Ionicons name="basketball-outline" size={48} color="#007AFF" style={styles.icon} />

      {/* Display the move name */}
      <Text style={styles.title}>{move.name}</Text>

      {/* Display the move description or fallback text if empty */}
      <Text style={styles.description}>
        {move.description?.trim() || 'No description added yet.'}
      </Text>
    </View>
  );
}

// Styles for layout and visuals
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24, // Adds spacing around content
    backgroundColor: '#fff', // White background for clean look
    alignItems: 'center', // Center content horizontally
    justifyContent: 'center', // Center content vertically
  },
  icon: {
    marginBottom: 20, // Adds spacing below icon
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16, // Space below title
    color: '#222', // Darker text for better contrast
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555', // Medium gray for subtle emphasis
    lineHeight: 24, // Improves readability
    textAlign: 'center',
  },
});
