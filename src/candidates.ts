import { WordleSimulator } from "./wordle-simulator.js";

/*
* Once we have feedback from a guess we can filter out all candidates that
* would not share the same feedback
*/

export const filterCandidates = (
  candidates: readonly string[],
  guess: string,
  observed: string,
): string[] => {
  return candidates.filter((candidate) => {
    const feedback = WordleSimulator.getFeedback({ guess, target: candidate });

    return feedback === observed;
  });
};
