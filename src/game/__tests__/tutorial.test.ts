import { createGame } from '../engine';
import { TUTORIAL_STEPS } from '../tutorial';

const containers = createGame(0).containers;

it('has 3 drops, each with a container of its color', () => {
  expect(TUTORIAL_STEPS).toHaveLength(3);
  for (const step of TUTORIAL_STEPS) {
    expect(containers.map((container) => container.color)).toContain(step.color);
    expect(containers[step.column]).toBeDefined();
  }
});

it('only lets a drop land by itself in the right container', () => {
  for (const step of TUTORIAL_STEPS.filter((entry) => entry.lands)) {
    expect(containers[step.column].color).toBe(step.color);
  }
});

it('asks to move the drop when it waits for a tap', () => {
  for (const step of TUTORIAL_STEPS.filter((entry) => !entry.lands)) {
    expect(containers[step.column].color).not.toBe(step.color);
  }
});
