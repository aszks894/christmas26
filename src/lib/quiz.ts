export type Answer = "right" | "wrong" | null;

export function scoreQuiz(answers: Answer[]): number {
  return answers.filter((a) => a === "right").length;
}

export function formatResults(facts: string[], answers: Answer[], note: string): string {
  const lines: string[] = [
    "🎄 Christmas Quiz Results 🎄",
    `Score: ${scoreQuiz(answers)} / ${facts.length} Right`,
    "",
    ...facts.map((fact, i) => {
      const verdict =
        answers[i] === "right" ? "Right ✅" : answers[i] === "wrong" ? "Wrong ❌" : "Unanswered";
      return `${i + 1}. ${verdict} — ${fact}`;
    }),
  ];
  const trimmed = note.trim();
  if (trimmed) lines.push("", `Note: ${trimmed}`);
  return lines.join("\n");
}

export function fillResultMessage(template: string, score: number, total: number): string {
  return template.replaceAll("{score}", String(score)).replaceAll("{total}", String(total));
}
