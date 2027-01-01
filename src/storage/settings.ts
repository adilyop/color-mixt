import Storage from 'expo-sqlite/kv-store';

export type Settings = {
  vibration: boolean;
  symbols: boolean;
  sound: boolean;
  music: boolean;
};

export const DEFAULT_SETTINGS: Settings = { vibration: true, symbols: true, sound: true, music: true };

const storageKey = (name: keyof Settings) => `settings.${name}`;

/** Saved choices, or `null` if storage cannot be read. */
export function readSettings(): Settings | null {
  const read = (name: keyof Settings) => {
    const value = Storage.getItemSync(storageKey(name));
    return value === null ? DEFAULT_SETTINGS[name] : value === 'true';
  };
  try {
    return {
      vibration: read('vibration'),
      symbols: read('symbols'),
      sound: read('sound'),
      music: read('music'),
    };
  } catch {
    return null;
  }
}

/** Returns false if the choice could not be saved. */
export function saveSetting(name: keyof Settings, value: boolean): boolean {
  try {
    Storage.setItemSync(storageKey(name), String(value));
    return true;
  } catch {
    return false;
  }
}
