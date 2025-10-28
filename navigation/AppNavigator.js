import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

// Enables native screen optimizations for better performance
enableScreens();

// Creates a native stack navigator instance
const Stack = createNativeStackNavigator();

// Import screen components
import TabNavigator from './TabNavigator';                            // Bottom tab navigator (Library, Bag, Settings)
import MoveDetailScreen from '../screens/MoveDetailScreen';           // Lists moves within a selected category
import SizeUpScreen from '../screens/SizeUpScreen';                   // Displays Size-Up subcategories
import MoveDescriptionScreen from '../screens/MoveDescriptionScreen'; // Shows detailed information about a selected move

export default function AppNavigator() {
  return (
    <NavigationContainer>
      {/* Stack navigator manages screen transitions across the app */}
      <Stack.Navigator
        initialRouteName="MainTabs" // Launches app with bottom tab navigator
        screenOptions={{
          headerBackTitleVisible: false, // Hides back button label for cleaner UI
          animation: 'slide_from_right', // Applies slide transition between screens
          headerStyle: {
            backgroundColor: '#fff', // Consistent header background
          },
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
            color: '#007AFF', // Matches app theme
          },
        }}
      >
        {/* Bottom tab navigator as the main entry point */}
        <Stack.Screen
          name="MainTabs"
          component={TabNavigator}
          options={{ headerShown: false }} // Hides header for tab layout
        />

        {/* Screen displaying moves for a selected category */}
        <Stack.Screen
          name="MoveDetail"
          component={MoveDetailScreen}
          options={({ route }) => {
            const category = route.params?.category;
            return {
              title: typeof category === 'string' && category.length > 0
                ? category
                : 'Move Detail', // Uses category name or fallback title
            };
          }}
        />

        {/* Screen for selecting Size-Up subcategories */}
        <Stack.Screen
          name="SizeUpCategory"
          component={SizeUpScreen}
          options={{
            title: 'Size-Up Variations', // Static title for this screen
          }}
        />

        {/* Screen showing detailed description of a selected move */}
        <Stack.Screen
          name="MoveDescription"
          component={MoveDescriptionScreen}
          options={({ route }) => {
            const moveName = route.params?.move?.name;
            return {
              title: typeof moveName === 'string' && moveName.length > 0
                ? moveName
                : 'Move Description', // Uses move name or fallback title
            };
          }}
        />

        {/* BagScreen is now only accessible via the tab navigator, so no stack registration is needed */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
