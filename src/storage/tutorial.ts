import Storage from 'expo-sqlite/kv-store';

const KEY = 'tutorialDone';

// Prevents showing the tutorial again in the same session if saving it failed.
let doneThisSession = false;

/** An unreadable storage counts as done, so that it never blocks the home screen. */
export function isTutorialDone(): boolean {
  if (doneThisSession) {
    return true;
  }
  try {
    return Storage.getItemSync(KEY) === 'true';
  } catch {
    return true;
  }
}

/** Called when the tutorial is completed or skipped. */
export function markTutorialDone(): void {
  doneThisSession = true;
  try {
    Storage.setItemSync(KEY, 'true');
  } catch {
    // Nothing to tell the player: the tutorial will only come back at the next launch.
  }
}
