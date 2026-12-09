import { describe, expect, it } from "vitest";
import { answers } from "./answers.js";
import { filterCandidates } from "./candidates.js";
import { WordleSimulator } from "./wordle-simulator.js";

describe("filterCandidates", () => {
  it("keeps words that would produce the observed feedback", () => {
    const result = filterCandidates(
      ["pasta", "about", "cigar", "salad"],
      "crane",
      "bbybb"
    );
    expect(result).toEqual(["pasta", "about", "salad"]);
  });

  it("keeps the original order of the candidates", () => {
    const result = filterCandidates(
      ["salad", "cigar", "about", "pasta"],
      "crane",
      "bbybb"
    );
    expect(result).toEqual(["salad", "about", "pasta"]);
  });

  it("does not modify the list it is given", () => {
    const candidates = ["pasta", "about", "cigar", "salad"];
    filterCandidates(candidates, "crane", "bbybb");
    expect(candidates).toEqual(["pasta", "about", "cigar", "salad"]);
  });

  it("returns an empty list when no candidate fits the feedback", () => {
    expect(filterCandidates(["cigar", "crane"], "crane", "bbbbb")).toEqual([]);
  });

  it("returns an empty list when given no candidates", () => {
    expect(filterCandidates([], "crane", "bbybb")).toEqual([]);
  });

  it("narrows to a single word when the guess is the answer", () => {
    expect(
      filterCandidates(["pasta", "about", "salad"], "salad", "ggggg")
    ).toEqual(["salad"]);
  });

  it("narrows further when filtering the result of an earlier guess", () => {
    const afterCrane = filterCandidates(
      ["pasta", "about", "cigar", "salad"],
      "crane",
      "bbybb"
    );
    const afterSalad = filterCandidates(afterCrane, "salad", "ygbyb");
    expect(afterSalad).toEqual(["pasta"]);
  });

  it("never rules out the real answer, across the full answer list", () => {
    for (const answer of answers.filter((_, i) => i % 50 === 0)) {
      const observed = WordleSimulator.getFeedback({
        guess: "crane",
        target: answer,
      });
      expect(filterCandidates(answers, "crane", observed)).toContain(answer);
    }
  });

  it("filters the full list correctly (133 words fit CRANE → bbybb)", () => {
    const result = filterCandidates(answers, "crane", "bbybb");
    expect(result).toHaveLength(133);
    expect(result).toContain("pasta");
    for (const word of result) {
      expect(WordleSimulator.getFeedback({ guess: "crane", target: word })).toBe(
        "bbybb"
      );
    }
  });
});
