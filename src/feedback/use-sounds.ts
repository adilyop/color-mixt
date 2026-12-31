import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useCallback } from 'react';

const GOOD = require('@/assets/sounds/good.wav');
const MISTAKE = require('@/assets/sounds/mistake.wav');

// A sound that cannot be played must not interrupt the game, hence the empty catch.
function replay(player: AudioPlayer) {
  player
    .seekTo(0)
    .then(() => player.play())
    .catch(() => {});
}

/** Sound effects, loaded once per screen. Silent, and nothing is loaded, when disabled. */
export function useSounds(enabled: boolean) {
  const good = useAudioPlayer(enabled ? GOOD : null);
  const mistake = useAudioPlayer(enabled ? MISTAKE : null);

  const playGood = useCallback(() => {
    if (enabled) {
      replay(good);
    }
  }, [enabled, good]);

  const playMistake = useCallback(() => {
    if (enabled) {
      replay(mistake);
    }
  }, [enabled, mistake]);

  return { playGood, playMistake };
}
