// src/components/GameCard.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GameCard({
  title,
  description,
  status,
  statusVariant = 'available', // 'available' | 'soon'
  imageSource,
  gradientColors,
  locked = false,
  onPress,
}) {
  const Tag = () => (
    <View
      style={[
        styles.cardTag,
        statusVariant === 'soon' && styles.cardTagSoon,
      ]}
    >
      <Text style={styles.cardTagText}>{status}</Text>
    </View>
  );

  const Thumb = () => {
    if (imageSource) {
      return (
        <ImageBackground
          source={imageSource}
          style={styles.cardThumb}
          imageStyle={styles.cardThumbImage}
          resizeMode="cover"
        >
          <View style={styles.cardThumbOverlay} />
        </ImageBackground>
      );
    }

    if (gradientColors) {
      return (
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.cardThumb}
        />
      );
    }

    return <View style={[styles.cardThumb, styles.cardThumbFallback]} />;
  };

  return (
    <TouchableOpacity
      style={[styles.card, locked && styles.cardLocked]}
      activeOpacity={locked ? 1 : 0.9}
      onPress={onPress}
    >
      <Tag />
      <Thumb />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    backgroundColor: 'rgba(6, 11, 25, 0.9)',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 18,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: 'rgba(17, 138, 178, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.5,
    shadowRadius: 35,
    elevation: 10,
    overflow: 'hidden',
  },
  cardLocked: {
    opacity: 0.8,
  },
  cardTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    zIndex: 2,
    paddingHorizontal: 12,   // mai lat
    paddingVertical: 6,      // mai înalt
    borderRadius: 999,
    backgroundColor: 'rgba(6, 214, 160, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(6, 214, 160, 0.8)',
  },
  cardTagSoon: {
    backgroundColor: 'rgba(148, 163, 184, 0.2)',
    borderColor: 'rgba(148, 163, 184, 0.9)',
  },
  cardTagText: {
    fontSize: 12,            // mai mare
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#f5f7ff',
  },
  cardThumb: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardThumbImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  cardThumbOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  cardThumbFallback: {
    backgroundColor: '#111827',
  },
  cardTitle: {
    marginTop: 4,
    marginBottom: 4,
    fontSize: 18,
    fontWeight: '700',
    color: '#f5f7ff',
  },
  cardDesc: {
    margin: 0,
    fontSize: 13,
    color: '#f5f7ff',
    opacity: 0.8,
  },
});

