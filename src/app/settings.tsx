import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BestScoreLabel } from '@/components/best-score-label';
import { PrimaryButton } from '@/components/primary-button';
import { SettingRow } from '@/components/setting-row';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';
import { readBestScore, resetBestScore } from '@/storage/best-score';
import { DEFAULT_SETTINGS, readSettings, saveSetting, type Settings } from '@/storage/settings';

export default function SettingsScreen() {
  const [saved] = useState(readSettings);
  const [settings, setSettings] = useState(saved ?? DEFAULT_SETTINGS);
  const [bestScore, setBestScore] = useState(readBestScore);
  const [error, setError] = useState<string | null>(saved ? null : fr.settings.readError);

  const change = (name: keyof Settings, value: boolean) => {
    if (saveSetting(name, value)) {
      setSettings((current) => ({ ...current, [name]: value }));
      setError(null);
    } else {
      setError(fr.settings.saveError);
    }
  };

  const reset = () => {
    if (resetBestScore()) {
      setBestScore(readBestScore());
      setError(null);
    } else {
      setError(fr.settings.saveError);
    }
  };

  const confirmReset = () => {
    Alert.alert(
      fr.settings.resetTitle,
      fr.settings.resetMessage,
      [
        { text: fr.settings.cancel, style: 'cancel' },
        { text: fr.settings.confirmReset, style: 'destructive', onPress: reset },
      ],
      { cancelable: true },
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Scrolls when a large system font makes the screen too tall. */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {fr.settings.title}
        </Text>
        <SettingRow
          label={fr.settings.sound}
          value={settings.sound}
          onChange={(value) => change('sound', value)}
        />
        <SettingRow
          label={fr.settings.music}
          value={settings.music}
          onChange={(value) => change('music', value)}
        />
        <SettingRow
          label={fr.settings.vibration}
          value={settings.vibration}
          onChange={(value) => change('vibration', value)}
        />
        <SettingRow
          label={fr.settings.symbols}
          value={settings.symbols}
          onChange={(value) => change('symbols', value)}
        />
        {error && (
          <Text accessibilityRole="alert" style={styles.error}>
            {error}
          </Text>
        )}
        <View style={styles.actions}>
          <BestScoreLabel score={bestScore} />
          <PrimaryButton label={fr.settings.reset} variant="secondary" onPress={confirmReset} />
          <PrimaryButton
            label={fr.privacy.title}
            variant="secondary"
            onPress={() => router.navigate('/privacy')}
          />
          <PrimaryButton label={fr.settings.back} onPress={() => router.back()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flexGrow: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    color: Colors.text,
    fontSize: 40,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  error: {
    color: Colors.error,
    fontSize: 16,
    textAlign: 'center',
  },
  actions: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
  },
});
