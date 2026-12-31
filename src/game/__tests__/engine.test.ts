import { CONFIG, DROP_COLORS, fallDurationMs, spawnIntervalMs } from '../config';
import {
  advance,
  createGame,
  hasNewGoodDrop,
  hasNewMistake,
  multiplierFor,
  tapContainer,
  type GameState,
} from '../engine';

/** Puts a single drop of the given container's color in play. */
function withDrop(state: GameState, colorColumn: number, column = colorColumn): GameState {
  return {
    ...state,
    nextSpawnAtMs: Number.MAX_SAFE_INTEGER,
    drops: [
      {
        id: state.nextDropId,
        column,
        color: state.containers[colorColumn].color,
        spawnedAtMs: state.timeMs,
        fallDurationMs: 4000,
      },
    ],
    nextDropId: state.nextDropId + 1,
  };
}

function sortCorrectly(state: GameState, times: number): GameState {
  let current = state;
  for (let i = 0; i < times; i++) {
    current = tapContainer(withDrop(current, 0), 0);
  }
  return current;
}

function withFills(fills: number[]): GameState {
  const game = createGame(1);
  return {
    ...game,
    containers: game.containers.map((container, i) => ({ ...container, fill: fills[i] })),
  };
}

const fills = (state: GameState) => state.containers.map((container) => container.fill);

/** Plays for `totalMs`, sorting a drop every 900 ms, advancing by the given step sizes. */
function play(seed: number, totalMs: number, steps: number[]): GameState {
  let state = createGame(seed);
  let timeMs = 0;
  for (let i = 0; timeMs < totalMs; i++) {
    const nextTapMs = (Math.floor(timeMs / 900) + 1) * 900;
    const step = Math.min(steps[i % steps.length], nextTapMs - timeMs, totalMs - timeMs);
    state = advance(state, step);
    timeMs += step;
    if (timeMs === nextTapMs && state.drops.length > 0) {
      const column = state.containers.findIndex((c) => c.color === state.drops[0].color);
      state = tapContainer(state, column);
    }
  }
  return state;
}

describe('determinism', () => {
  it('gives the same result for the same seed and actions', () => {
    expect(play(42, 60_000, [16])).toEqual(play(42, 60_000, [16]));
  });

  it('gives different games for different seeds', () => {
    const drops = (seed: number) => advance(createGame(seed), 9000).drops;
    expect(drops(1)).not.toEqual(drops(2));
  });

  it('does not depend on how the elapsed time is split', () => {
    const reference = play(42, 60_000, [900]);
    expect(reference.goodDrops).toBeGreaterThan(CONFIG.dropsPerLevel);
    expect(play(42, 60_000, [1])).toEqual(reference);
    expect(play(42, 60_000, [16, 17, 33, 250, 5])).toEqual(reference);
  });

  it('does not depend on the split when nobody plays', () => {
    let stepped = createGame(7);
    for (let i = 0; i < 4000; i++) {
      stepped = advance(stepped, 15);
    }
    expect(stepped).toEqual(advance(createGame(7), 60_000));
    expect(stepped.status).toBe('over');
  });

  it('rejects fractional or negative time', () => {
    expect(() => advance(createGame(1), 16.6)).toThrow(RangeError);
    expect(() => advance(createGame(1), -1)).toThrow(RangeError);
  });
});

describe('drops', () => {
  it('spawns at the start, then at each interval', () => {
    const first = advance(createGame(1), 0);
    expect(first.drops).toHaveLength(1);
    expect(advance(first, spawnIntervalMs(1) - 1).drops).toHaveLength(1);
    expect(advance(first, spawnIntervalMs(1)).drops).toHaveLength(2);
  });

  it('lands in the container below when not tapped', () => {
    const wrong = advance(withDrop(createGame(1), 0, 1), 4000);
    expect(fills(wrong)).toEqual([0, 1, 0]);
    const right = advance(withDrop(createGame(1), 2), 4000);
    expect(right.score).toBe(10);
    expect(right.drops).toHaveLength(0);
  });

  it('sends the lowest drop to the tapped container', () => {
    const state = advance(createGame(3), spawnIntervalMs(1));
    const tapped = tapContainer(state, 0);
    expect(tapped.drops).toEqual([state.drops[1]]);
  });

  it('ignores a tap without drops or outside the containers', () => {
    const empty = createGame(1);
    expect(tapContainer(empty, 0)).toBe(empty);
    const state = withDrop(empty, 0);
    expect(tapContainer(state, 3)).toBe(state);
  });
});

describe('landings', () => {
  it('records where each drop arrived, keeping the last 4', () => {
    const tapped = tapContainer(withDrop(createGame(1), 0), 2);
    expect(tapped.landings).toEqual([{ id: 1, column: 2, color: 'red' }]);
    expect(sortCorrectly(createGame(1), 6).landings.map((landing) => landing.id)).toEqual([
      3, 4, 5, 6,
    ]);
  });
});

describe('score and combo', () => {
  it('applies the multiplier from the drop after each threshold', () => {
    expect([4, 5, 9, 10, 19, 20].map(multiplierFor)).toEqual([1, 2, 2, 3, 3, 4]);
    expect(sortCorrectly(createGame(1), 5).score).toBe(50);
    expect(sortCorrectly(createGame(1), 6).score).toBe(70);
  });

  it('raises the fill and resets the streak on a wrong color', () => {
    const state = tapContainer(withDrop(sortCorrectly(createGame(1), 6), 0), 1);
    expect(state.streak).toBe(0);
    expect(state.score).toBe(70);
    expect(fills(state)).toEqual([0, 1, 0]);
  });

  it('relieves the leftmost fullest container every 10 drops in a row', () => {
    expect(fills(sortCorrectly(withFills([1, 3, 3]), 9))).toEqual([1, 3, 3]);
    expect(fills(sortCorrectly(withFills([1, 3, 3]), 10))).toEqual([1, 2, 3]);
    expect(fills(sortCorrectly(withFills([1, 3, 3]), 20))).toEqual([1, 2, 2]);
    expect(fills(sortCorrectly(withFills([0, 0, 0]), 10))).toEqual([0, 0, 0]);
  });
});

describe('mistakes', () => {
  it('reports a wrong color, tapped or fallen, but not a good one or a relief', () => {
    const state = withDrop(withFills([1, 0, 0]), 0);
    expect(hasNewMistake(state, tapContainer(state, 1))).toBe(true);
    const falling = withDrop(state, 0, 2);
    expect(hasNewMistake(falling, advance(falling, 4000))).toBe(true);
    expect(hasNewMistake(state, tapContainer(state, 0))).toBe(false);
    const beforeRelief = withDrop(sortCorrectly(withFills([1, 0, 0]), 9), 0);
    expect(hasNewMistake(beforeRelief, tapContainer(beforeRelief, 0))).toBe(false);
  });
});

describe('good drops', () => {
  it('reports a right color, tapped or fallen, but not a mistake', () => {
    const state = withDrop(createGame(1), 0);
    expect(hasNewGoodDrop(state, tapContainer(state, 0))).toBe(true);
    expect(hasNewGoodDrop(state, advance(state, 4000))).toBe(true);
    expect(hasNewGoodDrop(state, tapContainer(state, 1))).toBe(false);
    expect(hasNewGoodDrop(state, advance(state, 100))).toBe(false);
  });
});

describe('end of game', () => {
  it('is over when a container reaches 5 notches, then stays frozen', () => {
    const over = tapContainer(withDrop(withFills([0, 4, 0]), 0), 1);
    expect(over.status).toBe('over');
    expect(advance(over, 5000)).toBe(over);
    expect(tapContainer(over, 0)).toBe(over);
  });
});

describe('new containers', () => {
  const colors = (state: GameState) => state.containers.map((container) => container.color);
  const reach = (level: number) => (level - 1) * CONFIG.dropsPerLevel;

  it('adds a 4th container at level 4 and a 5th at level 8', () => {
    const counts = [reach(4) - 1, reach(4), reach(8) - 1, reach(8), reach(12)].map(
      (drops) => sortCorrectly(createGame(1), drops).containers.length,
    );
    expect(counts).toEqual([3, 4, 4, 5, 5]);
  });

  it('adds it on the right, empty, with a new color', () => {
    const before = sortCorrectly(createGame(1), reach(4) - 1);
    const mistake = tapContainer(withDrop(before, 0), 2);
    const after = sortCorrectly(mistake, 1);
    expect(colors(after)).toEqual([...colors(before), 'green']);
    expect(fills(after)).toEqual([0, 0, 1, 0]);
    expect(colors(sortCorrectly(createGame(1), reach(8)))).toEqual([...DROP_COLORS]);
  });

  it('spawns drops over and of the colors of all containers present', () => {
    let state: GameState = { ...sortCorrectly(createGame(1), reach(8)), nextSpawnAtMs: 0 };
    const columns = new Set<number>();
    const dropColors = new Set<string>();
    for (let i = 0; i < 100; i++) {
      state = advance({ ...state, drops: [], nextSpawnAtMs: state.timeMs }, 0);
      columns.add(state.drops[0].column);
      dropColors.add(state.drops[0].color);
    }
    expect([...columns].sort()).toEqual([0, 1, 2, 3, 4]);
    expect([...dropColors].sort()).toEqual([...DROP_COLORS].sort());
  });
});

describe('levels', () => {
  it('goes up every 15 good drops in total', () => {
    const afterMistake = tapContainer(withDrop(sortCorrectly(createGame(1), 14), 0), 1);
    expect(afterMistake.level).toBe(1);
    expect(sortCorrectly(afterMistake, 1).level).toBe(2);
  });

  it('speeds up within the limits', () => {
    expect([fallDurationMs(1), spawnIntervalMs(1)]).toEqual([4000, 1800]);
    expect([fallDurationMs(2), spawnIntervalMs(2)]).toEqual([3636, 1674]);
    expect([fallDurationMs(50), spawnIntervalMs(50)]).toEqual([1600, 700]);
  });
});
