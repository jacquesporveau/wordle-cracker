import { describe, expect, it } from "vitest";
import { groupByFeedback } from "./feedback-groups.js";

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

describe("groupByFeedback", () => {
  it("puts candidates that would show the same feedback in one group", () => {
    expect(groupByFeedback("fight", ightWords)).toEqual(
      new Map([
        ["bgggg", ["eight", "light", "might", "night", "right", "sight", "tight", "wight"]],
        ["ggggg", ["fight"]],
      ])
    );
  });

  it("splits candidates into more groups with a better guess", () => {
    expect(groupByFeedback("fresh", ightWords)).toEqual(
      new Map([
        ["bbyby", ["eight"]],
        ["gbbby", ["fight"]],
        ["bbbby", ["light", "might", "night", "tight", "wight"]],
        ["bybby", ["right"]],
        ["bbbyy", ["sight"]],
      ])
    );
  });

  it("keeps candidates in their original order within a group", () => {
    const reversed = [...ightWords].reverse();
    expect(groupByFeedback("fresh", reversed).get("bbbby")).toEqual([
      "wight",
      "tight",
      "night",
      "might",
      "light",
    ]);
  });

  it("places every candidate in exactly one group", () => {
    const groups = groupByFeedback("crane", ightWords);
    const grouped = [...groups.values()].flat();
    expect(grouped).toHaveLength(ightWords.length);
    expect(new Set(grouped)).toEqual(new Set(ightWords));
  });

  it("returns no groups when there are no candidates", () => {
    expect(groupByFeedback("crane", [])).toEqual(new Map());
  });

  it("does not modify the candidates", () => {
    const candidates = [...ightWords];
    groupByFeedback("fresh", candidates);
    expect(candidates).toEqual(ightWords);
  });
});
