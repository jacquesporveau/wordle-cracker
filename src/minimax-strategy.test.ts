import { afterEach, describe, expect, it, vi } from "vitest";
import { answers } from "./answers.js";
import { runBenchmark } from "./benchmark.js";
import { MinimaxStrategy } from "./minimax-strategy.js";
import { WordleSimulator } from "./wordle-simulator.js";
import { WordleSolver } from "./wordle-solver.js";

const ightWords = [
  "eight",
  "fight",
  "light",
  "might",
  "night",
  "right",
  "sight",
  "tight",
  "wight",
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe("MinimaxStrategy", () => {
  it("returns undefined when there are no candidates", () => {
    expect(new MinimaxStrategy().chooseGuess([])).toBeUndefined();
  });

  it("guesses the only candidate when one is left", () => {
    expect(new MinimaxStrategy().chooseGuess(["pasta"])).toBe("pasta");
  });

  it("chooses the guess whose largest group is smallest", () => {
    const strategy = new MinimaxStrategy(["fight", "fresh"]);
    expect(strategy.chooseGuess(ightWords)).toBe("fresh");
  });

  it("will guess a word that cannot be the answer if it splits better", () => {
    expect(new MinimaxStrategy().chooseGuess(ightWords)).toBe("fresh");
  });

  it("prefers a possible answer when scores tie", () => {
    const strategy = new MinimaxStrategy(["abbey", "pasta", "about"]);
    expect(strategy.chooseGuess(["about", "pasta"])).toBe("pasta");
  });

  it("breaks remaining ties by guess list order", () => {
    const strategy = new MinimaxStrategy(["light", "fight"]);
    expect(strategy.chooseGuess(ightWords)).toBe("light");
  });

  it("does not modify the candidates", () => {
    const candidates = [...ightWords];
    new MinimaxStrategy().chooseGuess(candidates);
    expect(candidates).toEqual(ightWords);
  });

  it.skip("remembers its choice for a candidate list it has already seen", () => {
    const strategy = new MinimaxStrategy();
    const first = strategy.chooseGuess(ightWords);

    const getFeedback = vi.spyOn(WordleSimulator, "getFeedback");
    const second = strategy.chooseGuess([...ightWords]);

    expect(second).toBe(first);
    expect(getFeedback).not.toHaveBeenCalled();
  });

  it.skip(
    "solves every answer in the list",
    () => {
      const strategy = new MinimaxStrategy();
      const result = runBenchmark(answers, () => new WordleSolver(strategy));

      expect(result.failedWords).toEqual([]);
      expect(result.solvedCount).toBe(2309);
    },
    60_000
  );
});
