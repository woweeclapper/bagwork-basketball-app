import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Icon library

// List of main move categories displayed on the screen
const categories = [
  'Transition',
  'Tempo',
  'Size-Up', // Navigates to subcategories
  'Isolation',
  'Triple Threats',
  'Finishing',
  'Post-Up',
];

// Optional icon mapping for each category
const categoryIcons = {
  Transition: 'arrow-forward-outline',
  Tempo: 'speedometer-outline',
  'Size-Up': 'walk-outline',
  Isolation: 'person-outline',
  'Triple Threats': 'flash-outline',
  Finishing: 'basketball-outline',
  'Post-Up': 'body-outline',
};

export default function MoveLibraryScreen() {
  const [selectedCategory, setSelectedCategory] = useState(null); // Tracks which category is currently selected
  const navigation = useNavigation(); // Hook to access navigation object

  // Handles user tapping on a category button
  const handleCategoryPress = (cat) => {
    setSelectedCategory(cat); // Update selected category for styling

    // Navigate to appropriate screen based on category
    const routeName = cat === 'Size-Up' ? 'SizeUpCategory' : 'MoveDetail';
    navigation.navigate(routeName, { category: cat }); // Pass category as param
  };

  return (
    <View style={styles.container}>
      {/* Screen title */}
      <Text style={styles.title}>Move Library</Text>

      {/* Instructional subtitle */}
      <Text style={styles.subtitle}>Tap a category to view its moves:</Text>

      {/* Render category buttons */}
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              selectedCategory === cat && styles.activeCategory,
            ]}
            onPress={() => handleCategoryPress(cat)}
            accessibilityLabel={`Category button for ${cat}`} // Added for accessibility
          >
            <View style={styles.buttonContent}>
              {/* Icon for the category */}
              <Ionicons
                name={categoryIcons[cat] || 'ellipse-outline'} // Fallback icon if none defined
                size={20}
                color={selectedCategory === cat ? '#fff' : '#007AFF'}
                style={styles.icon}
              />
              {/* Category name */}
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.activeCategoryText,
                ]}
              >
                {cat}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// Styles for layout and visuals
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  activeCategory: {
    backgroundColor: '#007AFF', // Highlight selected category
  },
  buttonContent: {
    flexDirection: 'row', // Align icon and text horizontally
    alignItems: 'center',
  },
  icon: {
    marginRight: 8, // Space between icon and text
  },
  categoryText: {
    color: '#000',
    fontWeight: '500',
    fontSize: 16,
  },
  activeCategoryText: {
    color: '#fff', // Text color when active
  },
});
