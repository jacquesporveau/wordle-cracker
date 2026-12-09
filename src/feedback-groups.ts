import { WordleSimulator } from "./wordle-simulator.js";

export const groupByFeedback = (
  guess: string,
  candidates: readonly string[],
): Map<string, string[]> => {
  const map = new Map<string, string[]>();

  candidates.forEach((candidate) => {
    const feedback = WordleSimulator.getFeedback({ guess, target: candidate });

    const group = map.get(feedback) ?? [];
    group.push(candidate);
    map.set(feedback, group);
  });

  return map;
};
