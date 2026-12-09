export interface GuessStrategy {
  chooseGuess(candidates: readonly string[]): string | undefined;
}
