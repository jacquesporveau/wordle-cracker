import { answers } from "./answers.js";
import { filterCandidates } from "./candidates.js";
import { FirstCandidateStrategy } from "./first-candidate-strategy.js";
import type { GuessStrategy } from "./guess-strategy.js";

export class WordleSolver {
  private candidates: readonly string[] = answers;

  constructor(
    private readonly strategy: GuessStrategy = new FirstCandidateStrategy()
  ) {}

  public getNextGuess({
    guess,
    feedback,
  }: {
    guess: string;
    feedback: string;
  }): string | undefined {
    this.candidates = filterCandidates(this.candidates, guess, feedback);

    return this.strategy.chooseGuess(this.candidates);
  }

  public reset(): void {
    this.candidates = answers;
  }
}
