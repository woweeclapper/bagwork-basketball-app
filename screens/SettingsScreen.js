import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';

// This screen displays basic settings options
export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = React.useState(false); // Tracks dark mode toggle

  // Handles toggle switch for dark mode
  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Handles clear data action
  const handleClearData = () => {
    Alert.alert('Clear Data', 'This would clear saved preferences or move history.');
    // Future: integrate with AsyncStorage or app state
  };

  return (
    <View style={styles.container}>
      {/* Screen title */}
      <Text style={styles.title}>Settings</Text>

      {/* Dark mode toggle */}
      <View style={styles.optionRow}>
        <Text style={styles.optionLabel}>Dark Mode</Text>
        <Switch value={isDarkMode} onValueChange={handleToggleDarkMode} />
      </View>

      {/* Clear data button */}
      <TouchableOpacity style={styles.clearButton} onPress={handleClearData}>
        <Text style={styles.clearButtonText}>Clear Saved Data</Text>
      </TouchableOpacity>
    </View>
  );
}

// Styles for layout and visuals
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  optionLabel: {
    fontSize: 18,
    color: '#333',
  },
  clearButton: {
    marginTop: 40,
    paddingVertical: 12,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});
