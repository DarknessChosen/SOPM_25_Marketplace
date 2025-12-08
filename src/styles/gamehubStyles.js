// src/styles/gamehubStyles.js
import { StyleSheet } from 'react-native';

export const gamehubStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  shellGradient: {
    flex: 1,
  },
  shellContent: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1100,
  },

  scrollContent: {
    flexGrow: 1,
  },

  // HERO
  hero: {
  // default: column
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 32,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 16,
    shadowColor: 'rgba(6, 214, 160, 1)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 16,
    elevation: 10,
  },
  heroText: {
  maxWidth: 420,
  alignItems: 'center',
  },
  title: {
  marginBottom: 8,
  fontSize: 44,
  letterSpacing: 11,
  textTransform: 'uppercase',
  fontWeight: '800',
  color: '#22d3ee',
  textShadowColor: 'rgba(34, 211, 238, 0.8)',
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 14,
  textAlign: 'center',
  },
  subtitle: {
  fontSize: 16,
  color: '#f5f7ff',
  opacity: 0.8,
  textAlign: 'center',
  },

  // GAMES SECTION
  gamesSection: {
    flex: 1,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#f5f7ff',
    opacity: 0.7,
    marginBottom: 18,
  },
  grid: {
    paddingBottom: 24,
  },

  // FOOTER
  footer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(15, 23, 42, 0.8)',
    paddingTop: 16,
    paddingBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#9ca3af',
    textAlign: 'center',
    paddingHorizontal: 20,
  },

  // GENERIC GAME SCREENS
  gameScreen: {
    flex: 1,
    backgroundColor: '#05060b',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  gameTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#e5e7ff',
    marginBottom: 8,
  },
  gameText: {
    fontSize: 14,
    color: '#d1d5db',
    textAlign: 'center',
  },
});
