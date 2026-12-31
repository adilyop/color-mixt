import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorContainer } from '@/components/color-container';
import { FallingDrop } from '@/components/falling-drop';
import { Overlay } from '@/components/overlay';
import { PrimaryButton } from '@/components/primary-button';
import { Splash } from '@/components/splash';
import { Colors } from '@/constants/theme';
import { useSounds } from '@/feedback/use-sounds';
import { createGame } from '@/game/engine';
import { TUTORIAL_STEPS } from '@/game/tutorial';
import { fr } from '@/i18n/fr';
import { DEFAULT_SETTINGS, readSettings } from '@/storage/settings';
import { markTutorialDone } from '@/storage/tutorial';

const FALL_MS = 2500;
/** Share of the fall after which a drop waiting for a tap stops. */
const WAITING_POINT = 0.5;

export default function TutorialScreen() {
  const [{ containers }] = useState(() => createGame(0));
  const [settings] = useState(() => readSettings() ?? DEFAULT_SETTINGS);
  const { playGood } = useSounds(settings.sound);
  const [stepIndex, setStepIndex] = useState(0);
  const [wrongTap, setWrongTap] = useState(false);
  const [fieldHeight, setFieldHeight] = useState(0);
  const clock = useSharedValue(0);
  const step = TUTORIAL_STEPS[stepIndex];

  // Every step ends with its drop arriving in the right container.
  const nextStep = useCallback(() => {
    playGood();
    setWrongTap(false);
    // Before the next drop mounts, so that it does not show where the previous one was.
    clock.set(0);
    setStepIndex((index) => index + 1);
  }, [clock, playGood]);

  const leave = () => {
    markTutorialDone();
    router.replace('/');
  };

  useEffect(() => {
    if (!step) {
      // Completed: saved now, even if the app is closed on the final message.
      markTutorialDone();
      return;
    }
    if (fieldHeight === 0) {
      return;
    }
    const end = step.lands ? FALL_MS : FALL_MS * WAITING_POINT;
    clock.set(0);
    clock.set(withTiming(end, { duration: end, easing: Easing.linear }));
    if (step.lands) {
      const timer = setTimeout(nextStep, end);
      return () => clearTimeout(timer);
    }
  }, [step, fieldHeight, clock, nextStep]);

  const tap = (column: number) => {
    if (!step) {
      return;
    }
    if (containers[column].color === step.color) {
      nextStep();
    } else {
      setWrongTap(true);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <PrimaryButton label={fr.tutorial.skip} variant="secondary" onPress={leave} />
        <Text accessibilityLiveRegion="polite" style={styles.instruction}>
          {step && (wrongTap ? fr.tutorial.wrongTap : fr.tutorial.steps(settings.symbols)[stepIndex])}
        </Text>
      </View>
      <View
        style={styles.field}
        onLayout={(event) => setFieldHeight(event.nativeEvent.layout.height)}>
        {/* Each finished step splashes into the container of its color. */}
        {TUTORIAL_STEPS.slice(0, stepIndex).map((done, index) => (
          <Splash
            key={index}
            column={containers.findIndex((container) => container.color === done.color)}
            columns={containers.length}
            color={done.color}
          />
        ))}
        {step && fieldHeight > 0 && (
          <FallingDrop
            key={stepIndex}
            drop={{
              id: stepIndex,
              column: step.column,
              color: step.color,
              spawnedAtMs: 0,
              fallDurationMs: FALL_MS,
            }}
            columns={containers.length}
            fieldHeight={fieldHeight}
            clock={clock}
            showSymbol={settings.symbols}
          />
        )}
      </View>
      <View style={styles.containers}>
        {containers.map((container, column) => (
          <ColorContainer
            key={container.color}
            container={container}
            showSymbol={settings.symbols}
            onPress={() => tap(column)}
          />
        ))}
      </View>
      {!step && (
        <Overlay title={fr.tutorial.doneTitle}>
          <Text style={styles.doneText}>{fr.tutorial.doneMessage}</Text>
          <PrimaryButton label={fr.tutorial.finish} onPress={leave} />
        </Overlay>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: 12,
    paddingHorizontal: 24,
    gap: 16,
  },
  instruction: {
    // Room for three lines, so that the field does not move between two messages.
    minHeight: 90,
    color: Colors.text,
    fontSize: 22,
    lineHeight: 30,
    textAlign: 'center',
  },
  field: {
    flex: 1,
    overflow: 'hidden',
  },
  containers: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  doneText: {
    color: Colors.textSecondary,
    fontSize: 20,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
