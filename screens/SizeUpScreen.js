import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'; // Icon library for button icons

// Subcategories under the "Size-Up" category
const sizeUpSubcategories = [
  '1 Dribble Size-Up',
  '2 Dribble Size-Up',
  '3 Dribble Size-Up',
];

// Icon mapping for each subcategory
const subcategoryIcons = {
  '1 Dribble Size-Up': 'hand-left-outline',
  '2 Dribble Size-Up': 'hand-right-outline',
  '3 Dribble Size-Up': 'walk-outline',
};

export default function SizeUpScreen() {
  const navigation = useNavigation(); // Navigation hook from React Navigation

  // Navigate to MoveDetail screen with selected subcategory
  const handleSubcategoryPress = (subcategory) => {
    navigation.navigate('MoveDetail', { category: subcategory }); // Pass subcategory as route param
  };

  return (
    <View style={styles.container}>
      {/* Screen title */}
      <Text style={styles.title}>Size-Up Variations</Text>

      {/* Subtitle prompting user action */}
      <Text style={styles.subtitle}>Choose a variation:</Text>

      {/* Render buttons for each subcategory */}
      <View style={styles.buttonContainer}>
        {sizeUpSubcategories.map((subcat) => (
          <TouchableOpacity
            key={subcat}
            style={styles.button}
            onPress={() => handleSubcategoryPress(subcat)}
            accessibilityLabel={`Navigate to ${subcat} moves`} // Accessibility improvement
          >
            <View style={styles.buttonContent}>
              {/* Icon for subcategory */}
              <Ionicons
                name={subcategoryIcons[subcat] || 'ellipse-outline'} // Fallback icon if undefined
                size={20}
                color="#fff"
                style={styles.icon}
              />
              {/* Subcategory label */}
              <Text style={styles.buttonText}>{subcat}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// Style definitions for layout and visuals
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60, // Top spacing for header
    paddingHorizontal: 20, // Horizontal padding for layout consistency
    backgroundColor: '#fff', // White background
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10, // Space below title
    color: '#222', // Dark text for contrast
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20, // Space below subtitle
    color: '#555', // Medium gray for readability
  },
  buttonContainer: {
    flexDirection: 'column', // Stack buttons vertically
  },
  button: {
    backgroundColor: '#007AFF', // Blue button background
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 12, // Space between buttons
  },
  buttonContent: {
    flexDirection: 'row', // Align icon and text horizontally
    alignItems: 'center',
  },
  icon: {
    marginRight: 10, // Space between icon and text
  },
  buttonText: {
    color: '#fff', // White text for contrast
    fontSize: 16,
    fontWeight: '600',
  },
});
