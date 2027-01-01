import { setAudioModeAsync } from 'expo-audio';

// Without this call, Android takes the audio focus and pauses the music of other apps,
// whatever the default announced by the documentation.
setAudioModeAsync({ interruptionMode: 'mixWithOthers' }).catch(() => {});
