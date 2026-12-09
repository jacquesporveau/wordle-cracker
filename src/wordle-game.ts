import prompts from "prompts";
import { MAX_GUESSES, SOLVED_FEEDBACK, STARTING_WORD } from "./constants.js";
import { MinimaxStrategy } from "./minimax-strategy.js";
import { WordleSolver } from "./wordle-solver.js";
import { type FeedbackResponse } from "./types.js";

export class WordleGame {
  private solver: WordleSolver;

  constructor() {
    this.solver = new WordleSolver(new MinimaxStrategy());
  }

  public async play(): Promise<void> {
    let currentGuess = STARTING_WORD;

    for (let guessNumber = 1; guessNumber <= MAX_GUESSES; guessNumber++) {
      console.log(`Your guess #${guessNumber} is "${currentGuess}"`);

      const feedback = (await prompts<string>({
        type: "text",
        name: "value",
        message: `What is the feedback for guess #${guessNumber}?`,
      })) as FeedbackResponse;

      if (feedback.value === SOLVED_FEEDBACK) {
        console.log(`The answer is "${currentGuess}"`);
        console.log(`I solved it in ${guessNumber} guesses!`);
        return;
      }

      const nextGuess = this.solver.getNextGuess({
        guess: currentGuess,
        feedback: feedback.value,
      });

      if (!nextGuess) {
        console.log("❌ No valid answers found. Check your feedback input.");
        return;
      }

      currentGuess = nextGuess;
      console.log(`Your next guess is "${currentGuess}"`);
    }
  }
}
