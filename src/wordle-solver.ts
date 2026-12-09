import { answers } from "./answers.js";
import { filterCandidates } from "./candidates.js";

export class WordleSolver {
  private candidates: readonly string[] = answers;

  public getNextGuess({
    guess,
    feedback,
  }: {
    guess: string;
    feedback: string;
  }): string | undefined {
    this.candidates = filterCandidates(this.candidates, guess, feedback);

    return this.candidates[0];
  }

  public reset(): void {
    this.candidates = answers;
  }
}
