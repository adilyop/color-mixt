import { useAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useEffect } from 'react';

import './audio-mode';

const MUSIC = require('@/assets/sounds/music.wav');

// Music that cannot be played must not interrupt the game, hence the empty catch.
function setPlaying(player: AudioPlayer, playing: boolean) {
  try {
    player.loop = true;
    if (playing) {
      player.play();
    } else {
      player.pause();
    }
  } catch {}
}

/**
 * Background music of a screen. It stops when the screen is closed, because the player is
 * then released. Nothing is loaded when disabled.
 */
export function useMusic(enabled: boolean, playing: boolean) {
  const player = useAudioPlayer(enabled ? MUSIC : null);

  // `pause` must be called even if Android already paused the player in the background:
  // otherwise expo-audio restarts it on the way back, behind the pause menu.
  useEffect(() => {
    if (enabled) {
      setPlaying(player, playing);
    }
  }, [enabled, player, playing]);
}
