import { answers } from "./answers.js";
import { runBenchmark, type BenchmarkResult } from "./benchmark.js";
import { MAX_GUESSES } from "./constants.js";
import { MinimaxStrategy } from "./minimax-strategy.js";
import { WordleSolver } from "./wordle-solver.js";

export class WordleTester {
  public async testAllWords(): Promise<void> {
    console.log("🧪 Testing solver against all words...");
    console.log(`Total words to test: ${answers.length}`);
    console.log("This takes a few minutes...");

    const strategy = new MinimaxStrategy();
    const startedAt = Date.now();
    this.displayResults(
      runBenchmark(
        answers,
        () => new WordleSolver(strategy),
        (done, total) => {
          if (done % 100 === 0 || done === total) {
            const seconds = Math.round((Date.now() - startedAt) / 1000);
            console.log(`Progress: ${done}/${total} words (${seconds}s)`);
          }
        }
      )
    );
  }

  private displayResults(result: BenchmarkResult): void {
    const percent = (count: number) =>
      ((count / result.total) * 100).toFixed(1);

    console.log("\n📊 RESULTS:");
    console.log(`Average guesses (solved games): ${result.averageGuesses.toFixed(2)}`);
    console.log(`Success rate: ${(result.successRate * 100).toFixed(1)}%`);
    console.log(`Failed words: ${result.failedWords.length}`);

    console.log("\n📈 Distribution:");
    for (let count = 1; count <= MAX_GUESSES; count++) {
      const games = result.distribution[count] ?? 0;
      console.log(`${count} guesses: ${games} words (${percent(games)}%)`);
    }
    console.log(
      `Failed: ${result.failedWords.length} words (${percent(result.failedWords.length)}%)`
    );

    if (result.failedWords.length > 0) {
      console.log(`\n❌ ${result.failedWords.join(", ")}`);
    }
  }
}
