import Storage from 'expo-sqlite/kv-store';

import { readBestScore, recordScore, resetBestScore } from '../best-score';

jest.mock('expo-sqlite/kv-store', () => ({
  __esModule: true,
  default: { getItemSync: jest.fn(), setItemSync: jest.fn(), removeItemSync: jest.fn() },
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
  storage.removeItemSync.mockReset().mockImplementation((key) => values.delete(key));
});

it('is 0 before any game', () => {
  expect(readBestScore()).toBe(0);
});

it('keeps only the highest score', () => {
  expect(recordScore(120)).toBe(120);
  expect(recordScore(80)).toBe(120);
  expect(recordScore(200)).toBe(200);
  expect(readBestScore()).toBe(200);
});

it('ignores an unreadable value', () => {
  storage.getItemSync.mockReturnValue('abc');
  expect(readBestScore()).toBe(0);
});

it('does not overwrite the record when it cannot be read', () => {
  storage.getItemSync.mockImplementation(fail);
  expect(recordScore(50)).toBeNull();
  expect(storage.setItemSync).not.toHaveBeenCalled();
});

it('reports a failed save', () => {
  storage.setItemSync.mockImplementation(fail);
  expect(recordScore(50)).toBeNull();
});

it('erases the record', () => {
  recordScore(120);
  expect(resetBestScore()).toBe(true);
  expect(readBestScore()).toBe(0);
});

it('reports a failed reset', () => {
  storage.removeItemSync.mockImplementation(fail);
  expect(resetBestScore()).toBe(false);
});
