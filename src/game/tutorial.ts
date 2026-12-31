import type { DropColor } from './config';

export type TutorialStep = {
  color: DropColor;
  /** Container the drop falls over. */
  column: number;
  /** When true the drop lands by itself; otherwise it waits for the player's tap. */
  lands: boolean;
};

/** Uses the three containers of a new game: red, blue, yellow. */
export const TUTORIAL_STEPS: readonly TutorialStep[] = [
  { color: 'red', column: 1, lands: false },
  { color: 'yellow', column: 0, lands: false },
  { color: 'blue', column: 1, lands: true },
];
