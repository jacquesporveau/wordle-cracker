import { describe, expect, it } from "vitest";
import { playGame, runBenchmark, summarize } from "./benchmark.js";
import { MAX_GUESSES } from "./constants.js";
import type { GuessStrategy } from "./guess-strategy.js";
import { WordleSolver } from "./wordle-solver.js";

describe("playGame", () => {
  it("solves in one guess when the answer is the starting word", () => {
    expect(playGame("crane")).toEqual({
      answer: "crane",
      guesses: ["crane"],
      solved: true,
    });
  });

  it("records every guess up to and including the answer", () => {
    expect(playGame("pasta")).toEqual({
      answer: "pasta",
      guesses: ["crane", "batty", "waltz", "pasta"],
      solved: true,
    });
  });

  it("recognises a win on an answer with a repeated letter", () => {
    const result = playGame("eerie");
    expect(result.solved).toBe(true);
    expect(result.guesses.at(-1)).toBe("eerie");
  });

  it("stops after the maximum number of guesses and reports a failure", () => {
    expect(playGame("lover")).toEqual({
      answer: "lover",
      guesses: ["crane", "rebut", "sower", "foyer", "homer", "poker"],
      solved: false,
    });
  });

  it("stops early and reports a failure when the solver has no guess", () => {
    const stuckSolver = {
      getNextGuess: () => undefined,
    } as unknown as WordleSolver;

    expect(playGame("pasta", stuckSolver)).toEqual({
      answer: "pasta",
      guesses: ["crane"],
      solved: false,
    });
  });

  it("starts each game with a fresh solver", () => {
    playGame("lover");
    expect(playGame("pasta").guesses).toEqual([
      "crane",
      "batty",
      "waltz",
      "pasta",
    ]);
  });
});

describe("summarize", () => {
  it("returns zeroed stats for no games", () => {
    expect(summarize([])).toEqual({
      total: 0,
      solvedCount: 0,
      failedWords: [],
      successRate: 0,
      averageGuesses: 0,
      distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
    });
  });

  it("counts solved games, failures, average and distribution", () => {
    expect(
      summarize([
        { answer: "crane", guesses: ["crane"], solved: true },
        { answer: "pasta", guesses: ["a", "b", "c", "pasta"], solved: true },
        { answer: "salad", guesses: ["a", "b", "c", "salad"], solved: true },
        { answer: "lover", guesses: ["a", "b", "c", "d", "e", "f"], solved: false },
      ])
    ).toEqual({
      total: 4,
      solvedCount: 3,
      failedWords: ["lover"],
      successRate: 0.75,
      averageGuesses: 3,
      distribution: { 1: 1, 2: 0, 3: 0, 4: 2, 5: 0, 6: 0 },
    });
  });
});

describe("runBenchmark", () => {
  it("plays every word in the list it is given", () => {
    const result = runBenchmark(["crane", "pasta", "lover"]);
    expect(result.total).toBe(3);
    expect(result.solvedCount).toBe(2);
    expect(result.failedWords).toEqual(["lover"]);
  });

  it("creates a new solver for every word", () => {
    let created = 0;
    runBenchmark(["crane", "pasta", "lover"], () => {
      created++;
      return new WordleSolver();
    });
    expect(created).toBe(3);
  });

  it("plays each game with the solver it is given", () => {
    const strategy: GuessStrategy = { chooseGuess: () => undefined };
    const result = runBenchmark(
      ["crane", "pasta"],
      () => new WordleSolver(strategy)
    );
    expect(result.solvedCount).toBe(1);
    expect(result.failedWords).toEqual(["pasta"]);
  });

  it("reports progress after each word", () => {
    const progress: [number, number][] = [];
    runBenchmark(
      ["crane", "pasta", "lover"],
      () => new WordleSolver(),
      (done, total) => progress.push([done, total])
    );
    expect(progress).toEqual([
      [1, 3],
      [2, 3],
      [3, 3],
    ]);
  });

  it(
    "matches the current baseline across the full answer list",
    () => {
      const result = runBenchmark();

      expect(result.total).toBe(2309);
      expect(result.solvedCount).toBe(2271);
      expect(result.failedWords).toHaveLength(38);
      expect(result.distribution).toEqual({
        1: 1,
        2: 141,
        3: 715,
        4: 865,
        5: 430,
        6: 119,
      });
      expect(
        Object.values(result.distribution).reduce((a, b) => a + b, 0)
      ).toBe(result.solvedCount);
      expect(Object.keys(result.distribution)).toHaveLength(MAX_GUESSES);
    },
    60_000
  );
});
