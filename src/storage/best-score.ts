import Storage from 'expo-sqlite/kv-store';

const KEY = 'bestScore';

/** Best score saved on the phone, 0 if there is none, `null` if storage cannot be read. */
export function readBestScore(): number | null {
  try {
    const value = Number(Storage.getItemSync(KEY) ?? 0);
    return Number.isSafeInteger(value) && value > 0 ? value : 0;
  } catch {
    return null;
  }
}

/** Saves `score` if it beats the record. Returns the record, `null` if storage fails. */
export function recordScore(score: number): number | null {
  const best = readBestScore();
  if (best === null || score <= best) {
    return best;
  }
  try {
    Storage.setItemSync(KEY, String(score));
    return score;
  } catch {
    return null;
  }
}

/** Returns false if the record could not be erased. */
export function resetBestScore(): boolean {
  try {
    Storage.removeItemSync(KEY);
    return true;
  } catch {
    return false;
  }
}
