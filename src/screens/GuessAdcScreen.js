// src/screens/GuessAdcScreen.js
import React, { useMemo, useState, useEffect } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { gamehubStyles as ghStyles } from '../styles/gamehubStyles';

// ========= DATASET =========
const CHAMPIONS = [
  {
    name: 'Jinx',
    gender: 'Female',
    species: 'Human',
    range: 525,
    regions: ['Zaun'],
    buildPath: 'Crit',
    keystone: 'Lethal Tempo',
    unorthodox: false,
  },
  {
    name: 'Caitlyn',
    gender: 'Female',
    species: 'Human',
    range: 650,
    regions: ['Piltover'],
    buildPath: 'Crit',
    keystone: 'Fleet Footwork',
    unorthodox: false,
  },
  {
    name: 'Ezreal',
    gender: 'Male',
    species: 'Human',
    range: 550,
    regions: ['Piltover'],
    buildPath: 'Hybrid',
    keystone: 'Press the Attack',
    unorthodox: false,
  },
  {
    name: 'Ashe',
    gender: 'Female',
    species: 'Human',
    range: 600,
    regions: ['Freljord'],
    buildPath: 'Crit',
    keystone: 'Lethal Tempo',
    unorthodox: false,
  },
  {
    name: 'Jhin',
    gender: 'Male',
    species: 'Human',
    range: 550,
    regions: ['Ionia'],
    buildPath: 'Crit',
    keystone: 'Fleet Footwork',
    unorthodox: false,
  },
  {
    name: 'Draven',
    gender: 'Male',
    species: 'Human',
    range: 550,
    regions: ['Noxus'],
    buildPath: 'Crit',
    keystone: 'Lethal Tempo',
    unorthodox: false,
  },
  {
    name: 'Samira',
    gender: 'Female',
    species: 'Human',
    range: 500,
    regions: ['Noxus', 'Shurima'],
    buildPath: 'Crit',
    keystone: 'Conqueror',
    unorthodox: false,
  },
  {
    name: 'Aphelios',
    gender: 'Male',
    species: 'Human',
    range: 550,
    regions: ['Targon'],
    buildPath: 'Crit',
    keystone: 'Lethal Tempo',
    unorthodox: false,
  },
  {
    name: 'Xayah',
    gender: 'Female',
    species: 'Vastayan',
    range: 525,
    regions: ['Ionia'],
    buildPath: 'Crit',
    keystone: 'Lethal Tempo',
    unorthodox: false,
  },
  {
    name: 'Miss Fortune',
    gender: 'Female',
    species: 'Human',
    range: 550,
    regions: ['Bilgewater'],
    buildPath: 'Crit',
    keystone: 'Press the Attack',
    unorthodox: false,
  },
  // unorthodox bot mages
  {
    name: 'Veigar',
    gender: 'Male',
    species: 'Yordle',
    range: 550,
    regions: ['Bandle City'],
    buildPath: 'AP',
    keystone: 'First Strike',
    unorthodox: true,
  },
  {
    name: 'Swain',
    gender: 'Male',
    species: 'Human',
    range: 525,
    regions: ['Noxus'],
    buildPath: 'AP',
    keystone: 'Conqueror',
    unorthodox: true,
  },
  {
    name: 'Brand',
    gender: 'Male',
    species: 'Human',
    range: 550,
    regions: ['Runeterra'],
    buildPath: 'AP',
    keystone: 'Dark Harvest',
    unorthodox: true,
  },
];

// ========= HELPERS =========
function pickRandomChampion() {
  const index = Math.floor(Math.random() * CHAMPIONS.length);
  return CHAMPIONS[index];
}

function normalizeName(v) {
  return v.trim().toLowerCase();
}

function findChampionByName(name) {
  const n = normalizeName(name);
  return CHAMPIONS.find((c) => normalizeName(c.name) === n) || null;
}

function regionsStatus(guessRegions, targetRegions) {
  const intersection = guessRegions.filter((r) => targetRegions.includes(r));
  if (intersection.length === 0) return 'wrong';
  const sameLength = guessRegions.length === targetRegions.length;
  const sameSet =
    sameLength &&
    guessRegions.every((r) => targetRegions.includes(r)) &&
    targetRegions.every((r) => guessRegions.includes(r));
  if (sameSet) return 'correct';
  return 'partial';
}

function rangeInfo(guessRange, targetRange) {
  if (guessRange === targetRange) {
    return { status: 'correct', hint: 'Same' };
  }
  if (guessRange < targetRange) {
    return { status: 'wrong', hint: 'Higher' };
  }
  return { status: 'wrong', hint: 'Lower' };
}

function statusEq(a, b) {
  return a === b ? 'correct' : 'wrong';
}

// ========= CELL COMPONENT (NATIVE) =========
function Cell({ data }) {
  const status = data.status || 'wrong';
  const statusStyle =
    status === 'correct'
      ? styles.cellCorrect
      : status === 'partial'
      ? styles.cellPartial
      : styles.cellWrong;

  return (
    <View style={[styles.cell, statusStyle]}>
      <Text style={styles.cellValue}>{data.value}</Text>
    </View>
  );
}

// ========= MAIN SCREEN =========
export default function GuessAdcScreen({ navigation }) {
    useEffect(() => {
    // când intri pe ecran: blochează în landscape
    ScreenOrientation.lockAsync(
      ScreenOrientation.OrientationLock.LANDSCAPE
    );

    // când ieși: revino la portrait
    return () => {
      ScreenOrientation.lockAsync(
        ScreenOrientation.OrientationLock.PORTRAIT_UP
      );
    };
  }, []);
  const [secret, setSecret] = useState(() => pickRandomChampion());
  const [input, setInput] = useState('');
  const [rows, setRows] = useState([]); // { champ, fields }
  const [message, setMessage] = useState('');

  const gameWon =
    rows.length > 0 && rows[rows.length - 1].champ.name === secret.name;

  const headerFields = useMemo(
    () => [
      'Champion',
      'Gender',
      'Species',
      'Attack range',
      'Region(s)',
      'Build path(s)',
      'Keystone(s)',
      'Illegal',
    ],
    []
  );

  function handleGuess() {
    if (!input.trim()) return;

    const champ = findChampionByName(input);
    if (!champ) {
      setMessage('Champion not in ADC list or typo.');
      return;
    }

    const range = rangeInfo(champ.range, secret.range);
    const regionStatusValue = regionsStatus(champ.regions, secret.regions);

    const newRow = {
      champ,
      fields: {
        gender: {
          value: champ.gender,
          status: statusEq(champ.gender, secret.gender),
        },
        species: {
          value: champ.species,
          status: statusEq(champ.species, secret.species),
        },
        range: {
          value: `${champ.range} (${range.hint})`,
          status: range.status,
        },
        regions: {
          value: champ.regions.join(', '),
          status: regionStatusValue,
        },
        buildPath: {
          value: champ.buildPath,
          status: statusEq(champ.buildPath, secret.buildPath),
        },
        keystone: {
          value: champ.keystone,
          status: statusEq(champ.keystone, secret.keystone),
        },
        unorthodox: {
          value: champ.unorthodox ? 'Yes' : 'No',
          status: statusEq(champ.unorthodox, secret.unorthodox),
        },
      },
    };

    setRows((prev) => [...prev, newRow]);
    setInput('');

    if (champ.name === secret.name) {
      setMessage(`GG! The ADC was ${secret.name}.`);
    } else {
      setMessage('Good guess, but not quite there.');
    }
  }

  function handleNewGame() {
    setSecret(pickRandomChampion());
    setRows([]);
    setInput('');
    setMessage('');
  }

  return (
    <SafeAreaView style={ghStyles.safeArea}>
      <ImageBackground
        source={require('../../assets/games/guess_adc/bg-adc.png')}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <View style={styles.backgroundOverlay}>
          <ScrollView
            contentContainerStyle={styles.page}
            showsVerticalScrollIndicator={false}
          >
            {/* TOP PANEL */}
            <View style={styles.topPanel}>
              {/* Header row */}
              <View style={styles.headerRow}>
                <View style={styles.headerTextBlock}>
                  <Text style={styles.title}>GUESS THE ADC</Text>
                  <Text style={styles.subtitle}>
                    Like LoLdle, but only for bot lane enjoyers.
                  </Text>
                </View>

                <View style={styles.headerActions}>
                  <TouchableOpacity
                    style={[styles.button, styles.buttonGhost]}
                    onPress={handleNewGame}
                  >
                    <Text style={styles.buttonGhostText}>New game</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.button, styles.buttonGhost]}
                    onPress={() => navigation.goBack()}
                  >
                    <Text style={styles.buttonGhostText}>Back to GameHub</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Input form */}
              <View style={styles.form}>
                <Text style={styles.label}>
                  Type an ADC / bot mage name
                </Text>
                <View style={styles.inputRow}>
                  <TextInput
                    style={styles.input}
                    placeholder="Jinx, Caitlyn, Ezreal..."
                    placeholderTextColor="rgba(148,163,184,0.8)"
                    value={input}
                    onChangeText={setInput}
                    onSubmitEditing={handleGuess}
                    returnKeyType="done"
                  />
                  <TouchableOpacity
                    style={[styles.button, styles.buttonPrimary]}
                    onPress={handleGuess}
                  >
                    <Text style={styles.buttonPrimaryText}>Guess</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Messages */}
              {message ? (
                <Text style={styles.message}>{message}</Text>
              ) : null}
              {gameWon ? (
                <Text style={styles.winNote}>
                  You found the champion! You can keep guessing or start a new
                  game.
                </Text>
              ) : null}

              {/* Legend */}
              <View style={styles.legend}>
                <View style={[styles.pill, styles.pillCorrect]}>
                  <Text style={styles.pillText}>Correct</Text>
                </View>
                <View style={[styles.pill, styles.pillPartial]}>
                  <Text style={styles.pillText}>Partial</Text>
                </View>
                <View style={[styles.pill, styles.pillWrong]}>
                  <Text style={styles.pillText}>Wrong</Text>
                </View>
                <View style={[styles.pill, styles.pillRange]}>
                  <Text style={styles.pillText}>Range: Higher / Lower / Same</Text>
                </View>
              </View>
            </View>

            {/* GRID PANEL */}
            <View style={styles.gridPanel}>
              {/* facem tabelul scrollabil orizontal ca să încapă toate coloanele */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
              >
                <View style={styles.gridInner}>
                  {/* Header */}
                  <View style={styles.gridHeaderRow}>
                    {headerFields.map((h, index) => (
                      <View
                        key={h}
                        style={[
                          styles.headerCell,
                          index === 0 && styles.headerCellChamp,
                        ]}
                      >
                        <Text style={styles.headerCellText}>{h}</Text>
                      </View>
                    ))}
                  </View>

                  {/* Body */}
                  <View style={styles.gridBody}>
                    {rows.length === 0 ? (
                      <Text style={styles.emptyRow}>
                        No guesses yet. Make your first guess to start the grid.
                      </Text>
                    ) : (
                      rows.map((row, index) => {
                        const { champ, fields } = row;
                        return (
                          <View
                            key={champ.name + index}
                            style={styles.gridRow}
                          >
                            {/* Champion cell */}
                            <View style={[styles.cell, styles.cellChamp]}>
                              <View style={styles.champContainer}>
                                <View style={styles.champIcon}>
                                  <Text style={styles.champPlaceholderText}>
                                    {champ.name[0]}
                                  </Text>
                                </View>
                                <Text style={styles.champName}>
                                  {champ.name}
                                </Text>
                              </View>
                            </View>

                            {/* Other fields */}
                            <Cell data={fields.gender} />
                            <Cell data={fields.species} />
                            <Cell data={fields.range} />
                            <Cell data={fields.regions} />
                            <Cell data={fields.buildPath} />
                            <Cell data={fields.keystone} />
                            <Cell data={fields.unorthodox} />
                          </View>
                        );
                      })
                    )}
                  </View>
                </View>
              </ScrollView>
            </View>
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

// ========= STYLES =========
const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  backgroundOverlay: {
    flex: 1,
    backgroundColor: 'rgba(3,7,18,0.8)',
  },

  // pagina întreagă
  page: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
    gap: 16,
  },

  // panouri
  topPanel: {
    width: '100%',
    maxWidth: 1000,
    backgroundColor: 'rgba(10, 16, 35, 0.88)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(56, 78, 126, 0.8)',
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.85,
    shadowRadius: 45,
    elevation: 16,
  },
  gridPanel: {
    width: '100%',
    maxWidth: 1000,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.35)',
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.85,
    shadowRadius: 45,
    elevation: 16,
  },

  // header row
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  headerTextBlock: {
    flexShrink: 1,
    paddingRight: 8,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },

  title: {
    fontSize: 22,               // un pic mai mic
    letterSpacing: 3.5,
    textTransform: 'uppercase',
    fontWeight: '600',
    color: '#facc6b',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 12,
    color: '#e5e7eb',
    opacity: 0.8,
  },

  // form
  form: {
    marginTop: 4,
    marginBottom: 6,
    gap: 6,
  },
  label: {
    fontSize: 12,
    color: '#e5e7eb',
    opacity: 0.8,
    marginBottom: 2,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  input: {
    flex: 1,
    minWidth: 200,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.6)',
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    color: '#e5e7eb',
    fontSize: 13,
  },

  // buttons
  button: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  buttonPrimary: {
    backgroundColor: '#06d6a0',
    borderColor: '#118ab2',
  },
  buttonPrimaryText: {
    color: '#020617',
    fontWeight: '600',
    fontSize: 13,
  },
  buttonGhost: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(148, 163, 184, 0.6)',
  },
  buttonGhostText: {
    color: '#e5e7eb',
    fontSize: 13,
  },

  // messages
  message: {
    marginTop: 6,
    fontSize: 12,
    color: '#e5e7eb',
    opacity: 0.85,
  },
  winNote: {
    marginTop: 2,
    fontSize: 12,
    color: '#22c55e',
  },

  // legend
  legend: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',   // centram toate pastilele
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    minWidth: 90,               // suficient pentru text complet
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillText: {
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '600',
    textAlign: 'center',
    color: '#f9fafb',
  },
  pillCorrect: {
    backgroundColor: '#16a34a',
    borderColor: '#22c55e',
  },
  pillPartial: {
    backgroundColor: '#eab308',
    borderColor: '#facc15',
  },
  pillWrong: {
    backgroundColor: '#b91c1c',
    borderColor: '#ef4444',
  },
  pillRange: {
    backgroundColor: '#374151',
    borderColor: '#9ca3af',
  },

  // grid
  gridInner: {
    flex: 1,
  },
  gridHeaderRow: {
    flexDirection: 'row',
    marginBottom: 6,
    justifyContent: 'center',
  },
  gridBody: {
    flexDirection: 'column',
    gap: 4,
  },
  gridRow: {
    flexDirection: 'row',
    marginBottom: 4,
    alignItems: 'stretch',
  },

  headerCell: {
    flex: 1.1,
    marginRight: 10,
  },
  headerCellChamp: {
    flex: 1.6,
  },
  headerCellText: {
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 2,
    opacity: 0.85,
    fontWeight: '600',
    color: '#e5e7eb',
    textAlign: 'center',        // header centrat
  },

  // cells
  cell: {
    flex: 1.1,
    marginRight: 10,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(30, 41, 59, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',       // centru pe orizontală
  },
  cellChamp: {
    flex: 1.6,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
  },
  cellCorrect: {
    backgroundColor: 'rgba(22, 163, 74, 0.22)',
    borderColor: '#16a34a',
  },
  cellPartial: {
    backgroundColor: 'rgba(234, 179, 8, 0.22)',
    borderColor: '#eab308',
  },
  cellWrong: {
    backgroundColor: 'rgba(239, 68, 68, 0.18)',
    borderColor: '#ef4444',
  },
  cellValue: {
    fontSize: 12,                // un pic mai mic
    color: '#e5e7eb',
    textAlign: 'center',         // text centrat
  },

  // champ cell
  champContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',     // icon + nume centrate în celulă
  },
  champIcon: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  champPlaceholderText: {
    fontSize: 16,
    color: '#e5e7eb',
  },
  champName: {
    fontSize: 13,
    color: '#e5e7eb',
    flexShrink: 1,                // dacă e nume lung, se rupe pe două rânduri
  },

  // empty row
  emptyRow: {
    paddingVertical: 14,
    paddingHorizontal: 6,
    fontSize: 12,
    color: '#e5e7eb',
    opacity: 0.8,
    textAlign: 'center',
  },
});
