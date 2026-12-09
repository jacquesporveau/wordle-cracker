import type { GuessStrategy } from "./guess-strategy.js";

export class FirstCandidateStrategy implements GuessStrategy {
  public chooseGuess(candidates: readonly string[]): string | undefined {
    return candidates[0];
  }
}
