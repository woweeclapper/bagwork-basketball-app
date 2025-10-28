import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Expo-compatible icon import

// Import screen components for each tab
import MoveLibraryScreen from '../screens/MoveLibraryScreen'; // Displays move categories
import SettingsScreen from '../screens/SettingsScreen';       // App settings screen
import BagScreen from '../screens/BagScreen';                 // Customized Bag screen

// Create a bottom tab navigator instance
const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false, // Hides the header bar for tab screens
        tabBarActiveTintColor: '#007AFF', // Color for active tab icons and labels
        tabBarInactiveTintColor: '#999',  // Color for inactive tab icons and labels
        tabBarStyle: {
          backgroundColor: '#fff',        // White background for tab bar
          borderTopWidth: 0.5,            // Subtle top border for separation
          borderTopColor: '#ccc',
        },
        tabBarIcon: ({ color, size }) => {
          // Determine icon name based on route name
          let iconName;

          switch (route.name) {
            case 'Library':
              iconName = 'book-outline'; // Icon for Move Library tab
              break;
            case 'Bag':
              iconName = 'basket-outline'; // Icon for Customized Bag tab
              break;
            case 'Settings':
              iconName = 'settings-outline'; // Icon for Settings tab
              break;
            default:
              iconName = 'ellipse-outline'; // Fallback icon if route is unknown
          }

          // Render the tab icon using Ionicons
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarLabel: route.name, // Uses route name as tab label
      })}
    >
      {/* Tab for Move Library screen */}
      <Tab.Screen
        name="Library"
        component={MoveLibraryScreen}
        options={{ tabBarLabel: 'Library' }} // Explicit label for consistency
      />

      {/* Tab for Customized Bag screen */}
      <Tab.Screen
        name="Bag"
        component={BagScreen}
        options={{
          tabBarLabel: 'Bag', // Explicit label for consistency
          unmountOnBlur: true, // Ensures BagScreen resets when tab is exited
        }}
      />

      {/* Tab for Settings screen */}
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarLabel: 'Settings' }} // Explicit label for consistency
      />
    </Tab.Navigator>
  );
}
