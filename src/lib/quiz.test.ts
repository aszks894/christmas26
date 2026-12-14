import { describe, expect, it } from "vitest";
import { fillResultMessage, formatResults, scoreQuiz } from "./quiz";

const facts = ["Fact one", "Fact two", "Fact three"];

describe("scoreQuiz", () => {
  it("counts right answers", () => {
    expect(scoreQuiz(["right", "right", "wrong"])).toBe(2);
  });
  it("all wrong scores zero", () => {
    expect(scoreQuiz(["wrong", "wrong"])).toBe(0);
  });
  it("unanswered does not score", () => {
    expect(scoreQuiz([null, "right", null])).toBe(1);
  });
  it("empty scores zero", () => {
    expect(scoreQuiz([])).toBe(0);
  });
});

describe("formatResults", () => {
  it("formats verdicts and omits empty note", () => {
    const text = formatResults(facts, ["right", "wrong", null], "");
    expect(text).toContain("Score: 1 / 3 Right");
    expect(text).toContain("1. Right ✅ — Fact one");
    expect(text).toContain("2. Wrong ❌ — Fact two");
    expect(text).toContain("3. Unanswered — Fact three");
    expect(text).not.toContain("Note:");
  });

  it("appends a trimmed note when present", () => {
    const text = formatResults(facts, ["right", "right", "right"], "  lovely quiz  ");
    expect(text).toContain("Note: lovely quiz");
    expect(text).toContain("Score: 3 / 3 Right");
  });
});

describe("fillResultMessage", () => {
  it("substitutes score and total tokens", () => {
    expect(fillResultMessage("You got {score} / {total} right!", 4, 6)).toBe(
      "You got 4 / 6 right!",
    );
  });
});
