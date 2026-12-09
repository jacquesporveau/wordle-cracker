import { answers } from "./answers.js";
import { MAX_GUESSES, SOLVED_FEEDBACK, STARTING_WORD } from "./constants.js";
import { WordleSimulator } from "./wordle-simulator.js";
import { WordleSolver } from "./wordle-solver.js";

export interface GameResult {
  answer: string;
  guesses: string[];
  solved: boolean;
}

export interface BenchmarkResult {
  total: number;
  solvedCount: number;
  failedWords: string[];
  successRate: number;
  averageGuesses: number;
  distribution: Record<number, number>;
}

export const playGame = (
  answer: string,
  solver: WordleSolver = new WordleSolver()
): GameResult => {
  const guesses: string[] = [];
  let guess: string | undefined = STARTING_WORD;

  while (guess !== undefined && guesses.length < MAX_GUESSES) {
    guesses.push(guess);
    const feedback = WordleSimulator.getFeedback({ guess, target: answer });

    if (feedback === SOLVED_FEEDBACK) {
      return { answer, guesses, solved: true };
    }

    guess = solver.getNextGuess({ guess, feedback });
  }

  return { answer, guesses, solved: false };
};

export const summarize = (games: readonly GameResult[]): BenchmarkResult => {
  const solvedGames = games.filter((game) => game.solved);
  const failedWords = games
    .filter((game) => !game.solved)
    .map((game) => game.answer);

  const distribution: Record<number, number> = {};
  for (let count = 1; count <= MAX_GUESSES; count++) {
    distribution[count] = 0;
  }
  for (const game of solvedGames) {
    distribution[game.guesses.length] =
      (distribution[game.guesses.length] ?? 0) + 1;
  }

  const totalGuesses = solvedGames.reduce(
    (sum, game) => sum + game.guesses.length,
    0
  );

  return {
    total: games.length,
    solvedCount: solvedGames.length,
    failedWords,
    successRate: games.length === 0 ? 0 : solvedGames.length / games.length,
    averageGuesses:
      solvedGames.length === 0 ? 0 : totalGuesses / solvedGames.length,
    distribution,
  };
};

export const runBenchmark = (
  answerList: readonly string[] = answers,
  createSolver: () => WordleSolver = () => new WordleSolver(),
  onProgress: (done: number, total: number) => void = () => {}
): BenchmarkResult =>
  summarize(
    answerList.map((answer, index) => {
      const game = playGame(answer, createSolver());
      onProgress(index + 1, answerList.length);
      return game;
    })
  );
