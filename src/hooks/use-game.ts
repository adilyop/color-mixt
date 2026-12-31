import { useCallback, useEffect, useRef, useState } from 'react';
import { useSharedValue } from 'react-native-reanimated';

import { advance, createGame, tapContainer, type GameState } from '@/game/engine';

/** A longer gap (app in background, frozen thread) is not counted as play time. */
const MAX_FRAME_MS = 100;

const newGame = () => createGame(Date.now() >>> 0);

/**
 * Runs the engine on the frame clock. React only re-renders when something happens;
 * between two events, drops move on the UI thread by reading `clock`.
 */
export function useGame() {
  const [state, setState] = useState<GameState>(newGame);
  const [gameId, setGameId] = useState(0);
  const stateRef = useRef(state);
  const clock = useSharedValue(0);

  const apply = useCallback((next: GameState) => {
    const previous = stateRef.current;
    stateRef.current = next;
    if (next.drops !== previous.drops || next.status !== previous.status) {
      setState(next);
    }
  }, []);

  const playing = state.status === 'playing';

  useEffect(() => {
    if (!playing) {
      return;
    }
    let lastFrame: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = Math.max(0, Math.floor(now - (lastFrame ?? now)));
      // Keeps the fraction of a millisecond for the next frame.
      lastFrame = elapsed > MAX_FRAME_MS ? now : (lastFrame ?? now) + elapsed;
      apply(advance(stateRef.current, Math.min(elapsed, MAX_FRAME_MS)));
      clock.set(stateRef.current.timeMs);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, gameId, apply, clock]);

  const tap = useCallback(
    (column: number) => apply(tapContainer(stateRef.current, column)),
    [apply],
  );

  const restart = useCallback(() => {
    const next = newGame();
    stateRef.current = next;
    clock.set(0);
    setState(next);
    setGameId((id) => id + 1);
  }, [clock]);

  return { state, gameId, clock, tap, restart };
}
