import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';

const WORDS = [
  'elma',
  'araba',
  'okul',
  'telefon',
  'bilgisayar',
  'programlama',
  'javascript',
  'reactnative',
  'emir',
  'anıl',
  'cengiz',
  'nehir',
];

const ALPHABET = 'abcçdefgğhıijklmnoöprsştuüvyz'.split('');

const DIFFICULTY_SETTINGS = {
  easy: { lives: 8, min: 3, max: 5 },
  medium: { lives: 6, min: 5, max: 7 },
  hard: { lives: 4, min: 7, max: 20 },
};

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [difficulty, setDifficulty] = useState(null);

  const startGame = (level) => {
    setDifficulty(level);
    setScreen('game');
  };

  if (screen === 'menu') {
    return (
      <View style={styles.menuContainer}>
        <Text style={styles.title}>🎯 Kelime Oyunu</Text>
        <Text style={styles.subtitle}>Zorluk Seç</Text>

        <TouchableOpacity
          style={[styles.menuBtn, { backgroundColor: '#4CAF50' }]}
          onPress={() => startGame('easy')}
        >
          <Text style={styles.menuText}>😊 Kolay</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuBtn, { backgroundColor: '#FFC107' }]}
          onPress={() => startGame('medium')}
        >
          <Text style={styles.menuText}>😐 Orta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuBtn, { backgroundColor: '#F44336' }]}
          onPress={() => startGame('hard')}
        >
          <Text style={styles.menuText}>😈 Zor</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <GameScreen difficulty={difficulty} goBack={() => setScreen('menu')} />;
}

function GameScreen({ difficulty, goBack }) {
  const settings = DIFFICULTY_SETTINGS[difficulty];
  const filteredWords = WORDS.filter(
    (w) => w.length >= settings.min && w.length <= settings.max
  );

  const [word, setWord] = useState(
    filteredWords[Math.floor(Math.random() * filteredWords.length)]
  );
  const [guesses, setGuesses] = useState([]);
  const [lives, setLives] = useState(settings.lives);

  const selectLetter = (letter) => {
    if (guesses.includes(letter) || lives === 0) return;
    setGuesses([...guesses, letter]);
    if (!word.includes(letter)) setLives(lives - 1);
  };

  const displayedWord = word
    .split('')
    .map((l) => (guesses.includes(l) ? l.toUpperCase() : '_'));

  const won = word.split('').every((l) => guesses.includes(l));
  const lost = lives === 0;

  const restartGame = () => {
    setWord(
      filteredWords[Math.floor(Math.random() * filteredWords.length)]
    );
    setGuesses([]);
    setLives(settings.lives);
  };

  return (
    <View style={styles.gameContainer}>
      {/* ORTA ALAN */}
      <View style={styles.centerArea}>
        <Text style={styles.subtitle}>
          Zorluk: {difficulty.toUpperCase()}
        </Text>

        <View style={styles.wordContainer}>
          {displayedWord.map((l, i) => (
            <View key={i} style={styles.letterBox}>
              <Text style={styles.letter}>{l}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.lives}>Kalan Can: {lives} ❤️</Text>

        {(won || lost) && (
          <TouchableOpacity style={styles.restartBtn} onPress={restartGame}>
            <Text style={styles.restartText}>
              {won
                ? '🎉 Kazandın! Tekrar Oyna'
                : `😢 Kaybettin! ${word.toUpperCase()}`}
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={goBack} style={{ marginTop: 10 }}>
          <Text style={{ color: '#1e3d59' }}>⬅ Menüye Dön</Text>
        </TouchableOpacity>
      </View>

      {/* ALT KLAVYE */}
      <View style={styles.keyboardContainer}>
        <View style={styles.keyboard}>
          {ALPHABET.map((letter) => {
            const disabled = guesses.includes(letter) || won || lost;
            const correct = word.includes(letter);

            return (
              <TouchableOpacity
                key={letter}
                style={[
                  styles.key,
                  disabled && styles.disabledKey,
                  guesses.includes(letter) &&
                    (correct ? styles.correctKey : styles.wrongKey),
                ]}
                onPress={() => selectLetter(letter)}
                disabled={disabled}
              >
                <Text style={styles.keyText}>
                  {letter.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f7',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1e3d59',
  },
  subtitle: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: '600',
    color: '#1e3d59',
  },
  menuBtn: {
    width: screenWidth - 80,
    padding: 18,
    borderRadius: 12,
    marginVertical: 10,
  },
  menuText: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },

  gameContainer: {
    flex: 1,
    backgroundColor: '#f0f4f7',
  },

  centerArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  wordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  letterBox: {
    width: 50,
    height: 60,
    margin: 5,
    borderBottomWidth: 4,
    borderBottomColor: '#1e3d59',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  letter: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1e3d59',
  },
  lives: {
    fontSize: 20,
    marginBottom: 10,
    color: '#f44336',
    fontWeight: '600',
  },

  keyboardContainer: {
    paddingBottom: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#e9eef2',
  },
  keyboard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  key: {
    backgroundColor: '#e0e0e0',
    margin: 4,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    minWidth: 40,
    alignItems: 'center',
  },
  keyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  disabledKey: {
    opacity: 0.5,
  },
  correctKey: {
    backgroundColor: '#4CAF50',
  },
  wrongKey: {
    backgroundColor: '#F44336',
  },
  restartBtn: {
    marginTop: 20,
    backgroundColor: '#1e3d59',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  restartText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});

