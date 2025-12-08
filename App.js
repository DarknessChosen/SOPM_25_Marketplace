// App.js
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import GuessAdcScreen from './src/screens/GuessAdcScreen';
import GuessArtistsScreen from './src/screens/GuessArtistsScreen';
import JocYScreen from './src/screens/JocYScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="GuessAdc" component={GuessAdcScreen} />
          <Stack.Screen name="GuessArtists" component={GuessArtistsScreen} />
          <Stack.Screen name="JocY" component={JocYScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
