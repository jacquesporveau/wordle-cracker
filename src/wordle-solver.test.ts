import { describe, expect, it } from "vitest";
import { answers } from "./answers.js";
import type { GuessStrategy } from "./guess-strategy.js";
import { WordleSolver } from "./wordle-solver.js";

describe("WordleSolver", () => {
  it("suggests the first remaining answer after one guess", () => {
    const solver = new WordleSolver();
    expect(solver.getNextGuess({ guess: "crane", feedback: "bbybb" })).toBe(
      "batty"
    );
  });

  it("keeps narrowing with each guess", () => {
    const solver = new WordleSolver();
    expect(solver.getNextGuess({ guess: "crane", feedback: "bbybb" })).toBe(
      "batty"
    );
    expect(solver.getNextGuess({ guess: "batty", feedback: "bgbgb" })).toBe(
      "waltz"
    );
    expect(solver.getNextGuess({ guess: "waltz", feedback: "bgbgb" })).toBe(
      "pasta"
    );
  });

  it("accepts guesses it did not suggest", () => {
    const solver = new WordleSolver();
    solver.getNextGuess({ guess: "crane", feedback: "bbybb" });
    expect(solver.getNextGuess({ guess: "salad", feedback: "ygbyb" })).toBe(
      "pasta"
    );
  });

  it("returns the guess when the feedback is all green", () => {
    const solver = new WordleSolver();
    expect(solver.getNextGuess({ guess: "crane", feedback: "ggggg" })).toBe(
      "crane"
    );
  });

  it("returns undefined when no answer fits the feedback", () => {
    const solver = new WordleSolver();
    expect(
      solver.getNextGuess({ guess: "crane", feedback: "yyyyy" })
    ).toBeUndefined();
  });

  it("stays empty once no answer fits", () => {
    const solver = new WordleSolver();
    solver.getNextGuess({ guess: "crane", feedback: "yyyyy" });
    expect(
      solver.getNextGuess({ guess: "crane", feedback: "bbybb" })
    ).toBeUndefined();
  });

  it("starts over with every answer after reset", () => {
    const solver = new WordleSolver();
    solver.getNextGuess({ guess: "crane", feedback: "yyyyy" });
    solver.reset();
    expect(solver.getNextGuess({ guess: "crane", feedback: "bbybb" })).toBe(
      "batty"
    );
  });

  it("keeps separate solvers independent", () => {
    const first = new WordleSolver();
    const second = new WordleSolver();
    first.getNextGuess({ guess: "crane", feedback: "yyyyy" });
    expect(second.getNextGuess({ guess: "crane", feedback: "bbybb" })).toBe(
      "batty"
    );
  });

  it("does not change the shared answer list", () => {
    const solver = new WordleSolver();
    solver.getNextGuess({ guess: "crane", feedback: "bbybb" });
    solver.reset();
    expect(answers).toHaveLength(2309);
    expect(answers[0]).toBe("cigar");
  });
});

describe("WordleSolver with a strategy", () => {
  it("returns the guess its strategy chooses", () => {
    const strategy: GuessStrategy = { chooseGuess: () => "fresh" };
    const solver = new WordleSolver(strategy);
    expect(solver.getNextGuess({ guess: "crane", feedback: "bbybb" })).toBe(
      "fresh"
    );
  });

  it("gives the strategy the remaining candidates after each guess", () => {
    const seen: (readonly string[])[] = [];
    const strategy: GuessStrategy = {
      chooseGuess: (candidates) => {
        seen.push(candidates);
        return candidates[0];
      },
    };
    const solver = new WordleSolver(strategy);

    solver.getNextGuess({ guess: "crane", feedback: "bbybb" });
    solver.getNextGuess({ guess: "batty", feedback: "bgbgb" });

    expect(seen).toHaveLength(2);
    expect(seen[0]).toHaveLength(133);
    expect(seen[0]).toContain("pasta");
    expect(seen[1]).toEqual(["waltz", "pasta", "faith"]);
  });
});
