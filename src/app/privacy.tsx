import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { Colors } from '@/constants/theme';
import { fr } from '@/i18n/fr';

export default function PrivacyScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {fr.privacy.title}
        </Text>
        {fr.privacy.intro.map((paragraph) => (
          <Text key={paragraph} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
        {fr.privacy.sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text accessibilityRole="header" style={styles.heading}>
              {section.title}
            </Text>
            {section.body.map((paragraph) => (
              <Text key={paragraph} style={styles.paragraph}>
                {paragraph}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
      <View style={styles.actions}>
        <PrimaryButton label={fr.settings.back} onPress={() => router.back()} />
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
    padding: 24,
    gap: 16,
  },
  title: {
    color: Colors.text,
    fontSize: 32,
    fontWeight: '700',
    textAlign: 'center',
  },
  section: {
    gap: 8,
  },
  heading: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  paragraph: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    alignItems: 'center',
    padding: 16,
  },
});
