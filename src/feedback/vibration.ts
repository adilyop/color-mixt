import * as Haptics from 'expo-haptics';

// A phone that cannot vibrate must not interrupt the game, hence the empty catch.
function notify(type: Haptics.NotificationFeedbackType) {
  Haptics.notificationAsync(type).catch(() => {});
}

export const vibrateMistake = () => notify(Haptics.NotificationFeedbackType.Warning);

export const vibrateGameOver = () => notify(Haptics.NotificationFeedbackType.Error);
