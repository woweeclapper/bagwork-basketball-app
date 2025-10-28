import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Navigation hooks
import AsyncStorage from '@react-native-async-storage/async-storage'; // Persistent storage

// This screen allows users to view and customize their personal move bag
export default function BagScreen() {
  const navigation = useNavigation(); // Access navigation instance
  const [bag, setBag] = useState([]); // Stores saved or custom moves
  const [customMove, setCustomMove] = useState(''); // Input for new custom move
  const lastProcessedMoveRef = useRef(null); // Tracks last processed move to avoid duplicates

  // Load saved bag from AsyncStorage on mount
  useEffect(() => {
    const loadBag = async () => {
      try {
        const storedBag = await AsyncStorage.getItem('userBag');
        if (storedBag) {
          setBag(JSON.parse(storedBag));
        }
      } catch (error) {
        console.log('Error loading bag from storage:', error);
      }
    };

    loadBag();
  }, []);

  // Save bag to AsyncStorage whenever it changes
  useEffect(() => {
    const saveBag = async () => {
      try {
        await AsyncStorage.setItem('userBag', JSON.stringify(bag));
      } catch (error) {
        console.log('Error saving bag to storage:', error);
      }
    };

    saveBag();
  }, [bag]);

  // Adds a move passed via navigation when the tab is focused
  useFocusEffect(
    React.useCallback(() => {
      // Extract nested route state from tab navigator
      const state = navigation.getState();
      const mainTabsRoute = state.routes.find(r => r.name === 'MainTabs');
      const bagRoute = mainTabsRoute?.state?.routes?.find(r => r.name === 'Bag');
      const move = bagRoute?.params?.moveToAdd;

      // Validate move and ensure it's not already added or reprocessed
      if (
        move &&
        typeof move === 'object' &&
        move.name &&
        move.name !== lastProcessedMoveRef.current
      ) {
        const alreadyExists = bag.some((m) => m.name === move.name);
        if (!alreadyExists) {
          setBag((prev) => [...prev, move]); // Add move to bag
        }

        // Mark this move as processed to avoid duplicates
        lastProcessedMoveRef.current = move.name;
      }
    }, [navigation, bag])
  );

  // Adds a new custom move to the bag
  const handleAddCustomMove = () => {
    const trimmed = customMove.trim();
    if (trimmed.length === 0) return;

    setBag((prev) => [...prev, { name: trimmed, description: 'Custom move' }]);
    setCustomMove('');
  };

  // Removes a move from the bag
  const handleRemoveMove = (index) => {
    Alert.alert('Remove Move', 'Do you want to remove this move from your bag?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          setBag((prev) => prev.filter((_, i) => i !== index));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Screen title */}
      <Text style={styles.title}>My Bag</Text>

      {/* Input for adding a custom move */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a custom move"
          value={customMove}
          onChangeText={setCustomMove}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddCustomMove}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* List of saved moves */}
      <FlatList
        data={bag}
        keyExtractor={(item, index) => `bag-${index}`} // Unique key per item
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onLongPress={() => handleRemoveMove(index)} // Long press to remove
          >
            <Text style={styles.moveName}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Your bag is empty. Add moves to get started.</Text>
        }
      />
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
    marginBottom: 20,
    color: '#222',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  card: {
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 12,
  },
  moveName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#555',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
    marginTop: 40,
  },
});
