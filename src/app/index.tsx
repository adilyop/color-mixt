import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {fr.home.title}
        </Text>
        <PrimaryButton label={fr.home.play} onPress={() => router.navigate('/game')} />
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
