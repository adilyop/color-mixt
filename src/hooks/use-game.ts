import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { useMusic } from '@/feedback/use-music';
import { useSounds } from '@/feedback/use-sounds';
import { vibrateGameOver, vibrateMistake } from '@/feedback/vibration';
import {
  advance,
  createGame,
  hasNewGoodDrop,
  hasNewMistake,
  tapContainer,
  type GameState,
} from '@/game/engine';
import { recordScore } from '@/storage/best-score';
import { DEFAULT_SETTINGS, readSettings } from '@/storage/settings';

/** A longer gap (frozen thread) is not counted as play time. */
const MAX_FRAME_MS = 100;

const newGame = () => createGame(Date.now() >>> 0);

/**
 * Runs the engine on the frame clock. React only re-renders when something happens;
 * between two events, drops move on the UI thread by reading `clock`.
 */
export function useGame() {
  const [state, setState] = useState<GameState>(newGame);
  const [gameId, setGameId] = useState(0);
  // Settings are only reachable from the home screen, so they cannot change during a game.
  const [settings] = useState(() => readSettings() ?? DEFAULT_SETTINGS);
  const { playGood, playMistake } = useSounds(settings.sound);
  const [paused, setPaused] = useState(false);
  /** Record including the last finished game; `null` if it could not be saved. */
  const [bestScore, setBestScore] = useState<number | null>(null);
  const stateRef = useRef(state);
  // Read by the frame and touch callbacks, which can run before the next render.
  const pausedRef = useRef(false);
  const clock = useSharedValue(0);

  const apply = useCallback(
    (next: GameState) => {
      const previous = stateRef.current;
      stateRef.current = next;
      const ended = next.status === 'over' && previous.status !== 'over';
      if (ended) {
        setBestScore(recordScore(next.score));
      }
      const mistake = hasNewMistake(previous, next);
      if (hasNewGoodDrop(previous, next)) {
        playGood();
      }
      if (mistake) {
        playMistake();
      }
      if (settings.vibration) {
        if (ended) {
          vibrateGameOver();
        } else if (mistake) {
          vibrateMistake();
        }
      }
      if (next.drops !== previous.drops || next.status !== previous.status) {
        setState(next);
      }
    },
    [settings, playGood, playMistake],
  );

  const running = state.status === 'playing' && !paused;
  useMusic(settings.music, running);

  useEffect(() => {
    if (!running) {
      return;
    }
    let lastFrame: number | undefined;
    let frame = requestAnimationFrame(function tick(now) {
      if (pausedRef.current) {
        lastFrame = undefined;
        frame = requestAnimationFrame(tick);
        return;
      }
      const elapsed = Math.max(0, Math.floor(now - (lastFrame ?? now)));
      // Keeps the fraction of a millisecond for the next frame.
      lastFrame = elapsed > MAX_FRAME_MS ? now : (lastFrame ?? now) + elapsed;
      apply(advance(stateRef.current, Math.min(elapsed, MAX_FRAME_MS)));
      clock.set(stateRef.current.timeMs);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, gameId, apply, clock]);

  const pause = useCallback(() => {
    if (stateRef.current.status === 'playing') {
      pausedRef.current = true;
      setPaused(true);
    }
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
    setPaused(false);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (status) => {
      if (status !== 'active') {
        pause();
      }
    });
    return () => subscription.remove();
  }, [pause]);

  const tap = useCallback(
    (column: number) => {
      if (!pausedRef.current) {
        apply(tapContainer(stateRef.current, column));
      }
    },
    [apply],
  );

  /** Keeps the score of a game abandoned from the pause menu. */
  const abandon = useCallback(() => {
    if (stateRef.current.status === 'playing') {
      recordScore(stateRef.current.score);
    }
  }, []);

  const restart = useCallback(() => {
    abandon();
    const next = newGame();
    stateRef.current = next;
    clock.set(0);
    setState(next);
    setGameId((id) => id + 1);
    resume();
  }, [abandon, clock, resume]);

  return { state, settings, gameId, paused, bestScore, clock, tap, pause, resume, restart, abandon };
}
