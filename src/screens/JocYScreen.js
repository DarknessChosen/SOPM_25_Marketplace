import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { gamehubStyles as styles } from '../styles/gamehubStyles';

export default function JocYScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.gameScreen}>
        <Text style={styles.gameTitle}>Game Y</Text>
        <Text style={styles.gameText}>
          Under construction by teammate #2. 🚧
        </Text>
      </View>
    </SafeAreaView>
  );
}
