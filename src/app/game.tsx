import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColorContainer } from '@/components/color-container';
import { FallingDrop } from '@/components/falling-drop';
import { GameHud } from '@/components/game-hud';
import { GameOver } from '@/components/game-over';
import { Colors } from '@/constants/theme';
import { multiplierFor } from '@/game/engine';
import { useGame } from '@/hooks/use-game';

export default function GameScreen() {
  const { state, gameId, clock, tap, restart } = useGame();
  const [fieldHeight, setFieldHeight] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <GameHud score={state.score} multiplier={multiplierFor(state.streak)} level={state.level} />
      <View
        style={styles.field}
        onLayout={(event) => setFieldHeight(event.nativeEvent.layout.height)}>
        {fieldHeight > 0 &&
          state.drops.map((drop) => (
            <FallingDrop
              key={`${gameId}-${drop.id}`}
              drop={drop}
              columns={state.containers.length}
              fieldHeight={fieldHeight}
              clock={clock}
            />
          ))}
      </View>
      <View style={styles.containers}>
        {state.containers.map((container, column) => (
          <ColorContainer key={container.color} container={container} onPress={() => tap(column)} />
        ))}
      </View>
      {state.status === 'over' && <GameOver score={state.score} onReplay={restart} />}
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
    gap: 12,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
});
