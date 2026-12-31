import { setAudioModeAsync, useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useCallback, useEffect } from 'react';

const GOOD = require('@/assets/sounds/good.wav');
const MISTAKE = require('@/assets/sounds/mistake.wav');

// Without this call, Android takes the audio focus and pauses the music of other apps,
// whatever the default announced by the documentation.
setAudioModeAsync({ interruptionMode: 'mixWithOthers' }).catch(() => {});

// A sound that cannot be played must not interrupt the game, hence the empty catch.
function replay(player: AudioPlayer, volume = 1) {
  player.volume = volume;
  player
    .seekTo(0)
    .then(() => player.play())
    .catch(() => {});
}

/**
 * The first playback of a player is not heard on Android (seen on a Galaxy A12),
 * so it is spent silently as soon as the player exists.
 */
function useSoundPlayer(source: number, enabled: boolean) {
  const player = useAudioPlayer(enabled ? source : null);

  useEffect(() => {
    if (enabled) {
      replay(player, 0);
    }
  }, [enabled, player]);

  return useCallback(() => {
    if (enabled) {
      replay(player);
    }
  }, [enabled, player]);
}

/** Sound effects, loaded once per screen. Silent, and nothing is loaded, when disabled. */
export function useSounds(enabled: boolean) {
  const playGood = useSoundPlayer(GOOD, enabled);
  const playMistake = useSoundPlayer(MISTAKE, enabled);

  return { playGood, playMistake };
}
