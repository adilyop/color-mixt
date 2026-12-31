import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BestScoreLabel } from '@/components/best-score-label';
import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';
import { readBestScore } from '@/storage/best-score';

export default function HomeScreen() {
  const [bestScore, setBestScore] = useState(readBestScore);
  // Read again when coming back from a game.
  useFocusEffect(useCallback(() => setBestScore(readBestScore()), []));

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {fr.home.title}
        </Text>
        <PrimaryButton label={fr.home.play} onPress={() => router.navigate('/game')} />
        <BestScoreLabel score={bestScore} />
        <PrimaryButton
          label={fr.settings.title}
          variant="secondary"
          onPress={() => router.navigate('/settings')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 48,
    paddingHorizontal: 24,
  },
  title: {
    color: Colors.text,
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'center',
  },
});
