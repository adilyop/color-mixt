import {
  CONFIG,
  containerCount,
  DROP_COLORS,
  fallDurationMs,
  spawnIntervalMs,
  type DropColor,
} from './config';
import { nextRandom } from './random';

export type Container = {
  color: DropColor;
  fill: number;
};

export type Drop = {
  id: number;
  column: number;
  color: DropColor;
  spawnedAtMs: number;
  fallDurationMs: number;
};

/** A drop that reached a container, kept so that the screen can animate its arrival. */
export type Landing = {
  id: number;
  column: number;
  color: DropColor;
};

/** Enough for the arrivals that can be animating at the same time. */
const KEPT_LANDINGS = 4;

export type GameState = {
  status: 'playing' | 'over';
  timeMs: number;
  seed: number;
  nextSpawnAtMs: number;
  nextDropId: number;
  containers: readonly Container[];
  drops: readonly Drop[];
  landings: readonly Landing[];
  score: number;
  streak: number;
  goodDrops: number;
  level: number;
};

export function createGame(seed: number): GameState {
  return {
    status: 'playing',
    timeMs: 0,
    seed,
    nextSpawnAtMs: 0,
    nextDropId: 1,
    containers: addContainers([], containerCount(1)),
    drops: [],
    landings: [],
    score: 0,
    streak: 0,
    goodDrops: 0,
    level: 1,
  };
}

export function multiplierFor(streak: number): number {
  return CONFIG.combos.find((combo) => streak >= combo.streak)?.multiplier ?? 1;
}

/**
 * Moves the game forward. Events are resolved in chronological order, so the result
 * does not depend on how the elapsed time is split. Only whole milliseconds are
 * accepted: summing fractions would make that guarantee depend on rounding.
 */
export function advance(state: GameState, elapsedMs: number): GameState {
  if (!Number.isInteger(elapsedMs) || elapsedMs < 0) {
    throw new RangeError(`elapsedMs must be a non-negative integer, got ${elapsedMs}`);
  }

  const targetMs = state.timeMs + elapsedMs;
  let current = state;

  while (current.status === 'playing') {
    const drop = firstToLand(current.drops);
    const landingAtMs = drop ? drop.spawnedAtMs + drop.fallDurationMs : Infinity;
    const eventAtMs = Math.min(landingAtMs, current.nextSpawnAtMs);
    if (eventAtMs > targetMs) {
      return { ...current, timeMs: targetMs };
    }

    current = { ...current, timeMs: eventAtMs };
    current =
      drop && landingAtMs <= current.nextSpawnAtMs
        ? land(current, drop, drop.column)
        : spawn(current);
  }

  return current;
}

/** True if a drop went into a container of another color between the two states. */
export function hasNewMistake(previous: GameState, next: GameState): boolean {
  return next.containers.some(
    (container, index) => container.fill > (previous.containers[index]?.fill ?? 0),
  );
}

/** True if a drop went into the container of its color between the two states. */
export function hasNewGoodDrop(previous: GameState, next: GameState): boolean {
  return next.goodDrops > previous.goodDrops;
}

/** Sends the lowest drop into the container at `column`. */
export function tapContainer(state: GameState, column: number): GameState {
  if (state.status !== 'playing' || !state.containers[column]) {
    return state;
  }
  const drop = lowestDrop(state.drops, state.timeMs);
  return drop ? land(state, drop, column) : state;
}

function firstToLand(drops: readonly Drop[]): Drop | undefined {
  let first: Drop | undefined;
  for (const drop of drops) {
    if (!first || drop.spawnedAtMs + drop.fallDurationMs < first.spawnedAtMs + first.fallDurationMs) {
      first = drop;
    }
  }
  return first;
}

/** The drop closest to the containers, which is not always the first to land. */
function lowestDrop(drops: readonly Drop[], timeMs: number): Drop | undefined {
  const progress = (drop: Drop) => (timeMs - drop.spawnedAtMs) / drop.fallDurationMs;
  let lowest: Drop | undefined;
  for (const drop of drops) {
    if (!lowest || progress(drop) > progress(lowest)) {
      lowest = drop;
    }
  }
  return lowest;
}

function spawn(state: GameState): GameState {
  const column = nextRandom(state.seed);
  const color = nextRandom(column.seed);
  const count = state.containers.length;
  const drop: Drop = {
    id: state.nextDropId,
    column: Math.floor(column.value * count),
    color: state.containers[Math.floor(color.value * count)].color,
    spawnedAtMs: state.timeMs,
    fallDurationMs: fallDurationMs(state.level),
  };
  return {
    ...state,
    seed: color.seed,
    nextDropId: state.nextDropId + 1,
    nextSpawnAtMs: state.timeMs + spawnIntervalMs(state.level),
    drops: [...state.drops, drop],
  };
}

function land(state: GameState, drop: Drop, column: number): GameState {
  const drops = state.drops.filter((other) => other.id !== drop.id);
  const landing = { id: drop.id, column, color: drop.color };
  const landings = [...state.landings, landing].slice(-KEPT_LANDINGS);

  if (state.containers[column].color !== drop.color) {
    const containers = state.containers.map((container, index) =>
      index === column ? { ...container, fill: container.fill + 1 } : container,
    );
    const overflowed = containers[column].fill >= CONFIG.overflowFill;
    return { ...state, drops, landings, containers, streak: 0, status: overflowed ? 'over' : 'playing' };
  }

  const streak = state.streak + 1;
  const goodDrops = state.goodDrops + 1;
  const level = 1 + Math.floor(goodDrops / CONFIG.dropsPerLevel);
  const containers =
    streak % CONFIG.reliefStreak === 0 ? relieve(state.containers) : state.containers;

  return {
    ...state,
    drops,
    landings,
    streak,
    goodDrops,
    score: state.score + CONFIG.pointsPerDrop * multiplierFor(state.streak),
    level,
    containers: addContainers(containers, containerCount(level)),
  };
}

/** Appends empty containers on the right, each with the next unused color. */
function addContainers(containers: readonly Container[], count: number): readonly Container[] {
  if (containers.length >= count) {
    return containers;
  }
  const added = DROP_COLORS.slice(containers.length, count).map((color) => ({ color, fill: 0 }));
  return [...containers, ...added];
}

/** Removes one notch from the fullest container, the leftmost one on a tie. */
function relieve(containers: readonly Container[]): readonly Container[] {
  const highest = Math.max(...containers.map((container) => container.fill));
  if (highest === 0) {
    return containers;
  }
  const target = containers.findIndex((container) => container.fill === highest);
  return containers.map((container, index) =>
    index === target ? { ...container, fill: container.fill - 1 } : container,
  );
}
