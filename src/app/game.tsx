import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorContainer } from '@/components/color-container';
import { FallingDrop } from '@/components/falling-drop';
import { GameHud } from '@/components/game-hud';
import { GameOver } from '@/components/game-over';
import { PauseMenu } from '@/components/pause-menu';
import { Splash } from '@/components/splash';
import { Colors } from '@/constants/theme';
import { multiplierFor } from '@/game/engine';
import { useGame } from '@/hooks/use-game';

export default function GameScreen() {
  const {
    state,
    settings,
    gameId,
    paused,
    bestScore,
    clock,
    tap,
    pause,
    resume,
    restart,
    abandon,
  } = useGame();
  const [fieldHeight, setFieldHeight] = useState(0);
  const playing = state.status === 'playing';

  // During a game, the Android back button opens or closes the pause menu.
  useEffect(() => {
    if (!playing) {
      return;
    }
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      (paused ? resume : pause)();
      return true;
    });
    return () => subscription.remove();
  }, [playing, paused, pause, resume]);

  const quit = () => {
    abandon();
    router.dismissTo('/');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <GameHud
        score={state.score}
        multiplier={multiplierFor(state.streak)}
        level={state.level}
        onPause={pause}
      />
      <View
        style={styles.field}
        onLayout={(event) => setFieldHeight(event.nativeEvent.layout.height)}>
        {state.landings.map((landing) => (
          <Splash
            key={`${gameId}-${landing.id}`}
            column={landing.column}
            columns={state.containers.length}
            color={landing.color}
          />
        ))}
        {fieldHeight > 0 &&
          state.drops.map((drop) => (
            <FallingDrop
              key={`${gameId}-${drop.id}`}
              drop={drop}
              columns={state.containers.length}
              fieldHeight={fieldHeight}
              clock={clock}
              showSymbol={settings.symbols}
            />
          ))}
      </View>
      <View style={styles.containers}>
        {state.containers.map((container, column) => (
          <ColorContainer
            key={container.color}
            container={container}
            showSymbol={settings.symbols}
            onPress={() => tap(column)}
          />
        ))}
      </View>
      {paused && playing && <PauseMenu onResume={resume} onRestart={restart} onQuit={quit} />}
      {state.status === 'over' && (
        <GameOver
          score={state.score}
          bestScore={bestScore}
          level={state.level}
          onReplay={restart}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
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
});
