import { describe, expect, it } from "vitest";
import { WordleSimulator } from "./wordle-simulator.js";

describe("WordleSimulator.getFeedback", () => {
  it("marks every tile green when the guess is the answer", () => {
    expect(
      WordleSimulator.getFeedback({ guess: "crane", target: "crane" })
    ).toBe("ggggg");
  });

  it("marks every tile blank when no letters are shared", () => {
    expect(
      WordleSimulator.getFeedback({ guess: "sloth", target: "brick" })
    ).toBe("bbbbb");
  });

  it("gives a single answer letter to only one guess tile", () => {
    expect(
      WordleSimulator.getFeedback({ guess: "speed", target: "abide" })
    ).toBe("bbyby");
  });

  it("lets a repeated guess letter be green and yellow when the answer has two", () => {
    expect(
      WordleSimulator.getFeedback({ guess: "speed", target: "crepe" })
    ).toBe("bygyb");
  });

  it("marks greens before yellows so an exact match is never lost", () => {
    expect(
      WordleSimulator.getFeedback({ guess: "eerie", target: "there" })
    ).toBe("ybybg");
  });
});
