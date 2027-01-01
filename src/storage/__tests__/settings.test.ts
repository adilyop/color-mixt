import Storage from 'expo-sqlite/kv-store';

import { DEFAULT_SETTINGS, readSettings, saveSetting } from '../settings';

jest.mock('expo-sqlite/kv-store', () => ({
  __esModule: true,
  default: { getItemSync: jest.fn(), setItemSync: jest.fn() },
}));

const storage = jest.mocked(Storage);
const fail = () => {
  throw new Error('storage failure');
};

beforeEach(() => {
  const values = new Map<string, string>();
  storage.getItemSync.mockReset().mockImplementation((key) => values.get(key) ?? null);
  storage.setItemSync.mockReset().mockImplementation((key, value) => {
    values.set(key, String(value));
  });
});

it('enables vibration, symbols, sound and music by default', () => {
  expect(readSettings()).toEqual(DEFAULT_SETTINGS);
  expect(DEFAULT_SETTINGS).toEqual({ vibration: true, symbols: true, sound: true, music: true });
});

it('keeps each choice', () => {
  expect(saveSetting('symbols', false)).toBe(true);
  expect(readSettings()).toEqual({ vibration: true, symbols: false, sound: true, music: true });
  saveSetting('symbols', true);
  saveSetting('vibration', false);
  expect(readSettings()).toEqual({ vibration: false, symbols: true, sound: true, music: true });
  saveSetting('sound', false);
  expect(readSettings()).toEqual({ vibration: false, symbols: true, sound: false, music: true });
  saveSetting('music', false);
  expect(readSettings()).toEqual({ vibration: false, symbols: true, sound: false, music: false });
});

it('reports storage failures', () => {
  storage.getItemSync.mockImplementation(fail);
  storage.setItemSync.mockImplementation(fail);
  expect(readSettings()).toBeNull();
  expect(saveSetting('vibration', false)).toBe(false);
});
