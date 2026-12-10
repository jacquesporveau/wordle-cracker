import { answers } from "./answers.js";
import { groupByFeedback } from "./feedback-groups.js";
import type { GuessStrategy } from "./guess-strategy.js";

const largestGroupSize = (
  guess: string,
  candidates: readonly string[]
): number => {
  let largest = 0;

  for (const group of groupByFeedback(guess, candidates).values()) {
    if (group.length > largest) {
      largest = group.length;
    }
  }

  return largest;
};

export class MinimaxStrategy implements GuessStrategy {
  private readonly cache = new Map<string, string | undefined>();

  constructor(private readonly guesses: readonly string[] = answers) {}

  public chooseGuess(candidates: readonly string[]): string | undefined {
    if (candidates.length === 0) {
      return undefined;
    }

    const serializedCandidates = (this.serializeCandidates(candidates))

    if (this.cache.has(serializedCandidates)) {
      return this.cache.get(serializedCandidates)
    }

    const possibleAnswers = new Set(candidates);
    let bestGuess: string | undefined;
    let bestScore = Infinity;
    let bestIsCandidate = false;

    for (const guess of this.guesses) {
      const score = largestGroupSize(guess, candidates);
      const isCandidate = possibleAnswers.has(guess);

      const isBetter =
        score < bestScore ||
        (score === bestScore && isCandidate && !bestIsCandidate);

      if (isBetter) {
        bestGuess = guess;
        bestScore = score;
        bestIsCandidate = isCandidate;
      }
    }

    this.cache.set(serializedCandidates, bestGuess)

    return bestGuess;
  }

  private serializeCandidates(candidates: readonly string[]): string {
    return candidates.join('|');
  }
}
