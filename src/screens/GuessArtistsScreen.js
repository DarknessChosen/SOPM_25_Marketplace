import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { gamehubStyles as styles } from '../styles/gamehubStyles';

export default function GuessArtistsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.gameScreen}>
        <Text style={styles.gameTitle}>Guess The Artists</Text>
        <Text style={styles.gameText}>
          Placeholder pentru jocul colegului #1. 🎧
        </Text>
      </View>
    </SafeAreaView>
  );
}
