import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, LogBox } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Expo-compatible icon import
import AppNavigator from './navigation/AppNavigator'; // Main navigation stack

export default function App() {
  const [isLoading, setIsLoading] = useState(true); // Tracks loading state

  useEffect(() => {
    // Suppress specific warning messages during development
    LogBox.ignoreLogs([
      'Text strings must be rendered within a <Text> component',
    ]);

    // Preserve original console.warn to restore later
    const originalWarn = console.warn;

    // Override console.warn to log specific rendering warnings
    console.warn = (message) => {
      if (typeof message === 'string' && message.includes('Text strings must be rendered within a <Text> component')) {
        console.log('Text rendering warning detected:', message);
      } else {
        originalWarn(message);
      }
    };

    // Simulate a loading delay (e.g., splash screen, asset preloading, authentication check)
    const timer = setTimeout(() => {
      setIsLoading(false); // Ends loading state after 2 seconds
    }, 2000);

    // Cleanup: restore original console.warn and clear timer on unmount
    return () => {
      console.warn = originalWarn; // Restore original warning behavior
      clearTimeout(timer);         // Prevent memory leaks
    };
  }, []);

  // Display a loading screen while the app is initializing
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        {/* App icon */}
        <Ionicons name="basketball-outline" size={48} color="#007AFF" style={styles.icon} />

        {/* Loading spinner */}
        <ActivityIndicator size="large" color="#007AFF" />

        {/* Loading message */}
        <Text style={styles.loadingText}>Loading Basketball Classic...</Text>
      </View>
    );
  }

  // Render the main navigation stack once loading is complete
  return <AppNavigator />;
}

// Style definitions for layout and visual presentation
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center', // Vertically centers content
    alignItems: 'center',     // Horizontally centers content
    backgroundColor: '#fff',  // White background for a clean appearance
  },
  icon: {
    marginBottom: 20,         // Adds spacing between icon and spinner
  },
  loadingText: {
    marginTop: 20,            // Adds spacing between spinner and text
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',         // Matches spinner color for visual consistency
    textAlign: 'center',      // Ensures proper alignment across screen sizes
  },
});
