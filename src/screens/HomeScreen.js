// src/screens/HomeScreen.js
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { gamehubStyles as styles } from '../styles/gamehubStyles';
import GameCard from '../components/GameCard';

import oniLogo from '../../assets/logo_onimask.png';
import bgAdc from '../../assets/games/guess_adc/bg-adc.png';
import bgArtists from '../../assets/games/guess_artists/bg-artists.png';

const CURRENT_YEAR = new Date().getFullYear();

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#222a3d', '#05060b']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.shellGradient}
      >
        {/* Scroll peste TOT conținutul: hero + carduri + footer */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.shellContent}>
            {/* HERO */}
            <View style={styles.hero}>
              <Image
                source={oniLogo}
                style={styles.logo}
                resizeMode="contain"
              />
              <View style={styles.heroText}>
                <Text style={styles.title}>GAMEHUB</Text>
                <Text style={styles.subtitle}>
                  • Made by the Cyber-ninjas of UniTBv •
                </Text>
              </View>
            </View>

            {/* GAMES */}
            <View style={styles.gamesSection}>
              <Text style={styles.sectionTitle}>CHOOSE YOUR GAME</Text>

              <View style={styles.grid}>
                <GameCard
                  title="Guess The ADC"
                  description="Like LoLdle, but only for bot lane enjoyers."
                  status="Available"
                  statusVariant="available"
                  imageSource={bgAdc}
                  onPress={() => navigation.navigate('GuessAdc')}
                />

                <GameCard
                  title="Guess The Artists"
                  description="See how educated you are in the ways of music."
                  status="Available"
                  statusVariant="available"
                  imageSource={bgArtists}
                  onPress={() => navigation.navigate('GuessArtists')}
                />

                <GameCard
                  title="Game Y"
                  description="Coming from teammate #2."
                  status="Under Construction"
                  statusVariant="soon"
                  gradientColors={['#facc15', '#f97316', '#0b1324']}
                  locked
                  onPress={() => navigation.navigate('JocY')}
                />
              </View>
            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                © {CURRENT_YEAR} GameHub • Cyber Oni Arcade
              </Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}
