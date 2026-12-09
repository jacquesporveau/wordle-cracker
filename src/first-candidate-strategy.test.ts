import { describe, expect, it } from "vitest";
import { FirstCandidateStrategy } from "./first-candidate-strategy.js";

describe("FirstCandidateStrategy", () => {
  it("chooses the first candidate", () => {
    const strategy = new FirstCandidateStrategy();
    expect(strategy.chooseGuess(["batty", "pasta", "salad"])).toBe("batty");
  });

  it("chooses the only candidate when one is left", () => {
    const strategy = new FirstCandidateStrategy();
    expect(strategy.chooseGuess(["pasta"])).toBe("pasta");
  });

  it("returns undefined when there are no candidates", () => {
    const strategy = new FirstCandidateStrategy();
    expect(strategy.chooseGuess([])).toBeUndefined();
  });

  it("does not modify the candidates", () => {
    const strategy = new FirstCandidateStrategy();
    const candidates = ["batty", "pasta", "salad"];
    strategy.chooseGuess(candidates);
    expect(candidates).toEqual(["batty", "pasta", "salad"]);
  });
});
