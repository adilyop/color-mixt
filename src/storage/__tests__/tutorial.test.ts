const values = new Map<string, string>();
const mockGetItemSync = jest.fn();
const mockSetItemSync = jest.fn();

jest.mock('expo-sqlite/kv-store', () => ({
  __esModule: true,
  default: { getItemSync: mockGetItemSync, setItemSync: mockSetItemSync },
}));

const fail = () => {
  throw new Error('storage failure');
};

/** Loads the module again, as a new launch of the app would. */
function launch(): typeof import('../tutorial') {
  jest.resetModules();
  // A static import would keep the in-memory state between launches.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require('../tutorial');
}

beforeEach(() => {
  values.clear();
  mockGetItemSync.mockReset().mockImplementation((key) => values.get(key) ?? null);
  mockSetItemSync.mockReset().mockImplementation((key, value) => values.set(key, value));
});

it('is not done at the first launch', () => {
  expect(launch().isTutorialDone()).toBe(false);
});

it('stays done at the next launches', () => {
  launch().markTutorialDone();
  expect(launch().isTutorialDone()).toBe(true);
});

it('does not come back in the same session when saving fails', () => {
  mockSetItemSync.mockImplementation(fail);
  const tutorial = launch();
  tutorial.markTutorialDone();
  expect(tutorial.isTutorialDone()).toBe(true);
});

it('does not block the app when storage cannot be read', () => {
  mockGetItemSync.mockImplementation(fail);
  expect(launch().isTutorialDone()).toBe(true);
});
