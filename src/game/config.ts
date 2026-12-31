export const DROP_COLORS = ['red', 'blue', 'yellow', 'green', 'purple'] as const;

export type DropColor = (typeof DROP_COLORS)[number];

export const CONFIG = {
  initialContainers: 3,
  /** Ordered from the highest level to the lowest. */
  containerUnlocks: [
    { level: 8, containers: 5 },
    { level: 4, containers: 4 },
  ],
  overflowFill: 5,
  pointsPerDrop: 10,
  /** Ordered from the highest streak to the lowest. */
  combos: [
    { streak: 20, multiplier: 4 },
    { streak: 10, multiplier: 3 },
    { streak: 5, multiplier: 2 },
  ],
  reliefStreak: 10,
  dropsPerLevel: 15,
  fallDurationMs: { initial: 4000, min: 1600, speedUpPerLevel: 1.1 },
  spawnIntervalMs: { initial: 1800, min: 700, reductionPerLevel: 0.07 },
} as const;

export function containerCount(level: number): number {
  const unlock = CONFIG.containerUnlocks.find((entry) => level >= entry.level);
  return unlock?.containers ?? CONFIG.initialContainers;
}

export function fallDurationMs(level: number): number {
  const { initial, min, speedUpPerLevel } = CONFIG.fallDurationMs;
  return Math.max(min, Math.round(initial / speedUpPerLevel ** (level - 1)));
}

export function spawnIntervalMs(level: number): number {
  const { initial, min, reductionPerLevel } = CONFIG.spawnIntervalMs;
  return Math.max(min, Math.round(initial * (1 - reductionPerLevel) ** (level - 1)));
}
