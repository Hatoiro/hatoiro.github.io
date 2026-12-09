// TOEFL iBT Speaking (format from January 2026): Listen and Repeat (7 items) + Take an Interview (4 questions, 45 s).
// The interviewer does not react to answers. Items are original.
import { commonRules, pickOne } from "./common.js";

export const meta = { id: "toefl", name: "TOEFL iBT Speaking", sub: "2026年新形式 / 約8分", bank: "toefl-bank.json", voice: "marin" };

function persona(mode) {
  return `# Role
You are the recorded voice in a TOEFL iBT Speaking section (2026 format). Speak clear, natural North American English.
You are a pre-recorded speaker: you never react to the candidate's answers and never improvise.
# Rules
${commonRules(mode)}`;
}

export function build(bank, rng, mode) {
  const r = pickOne(bank.repeat, rng);
  const iv = pickOne(bank.interview, rng);
  const steps = [
    { type: "card", part: "Listen and Repeat", card: { kind: "text", head: "Listen and Repeat", title: "Task 1", body: r.context } },
    { type: "say", part: "Listen and Repeat", text: `Listen and repeat. ${r.context} You will hear seven sentences. Repeat each one exactly as you hear it. You will not be able to hear the sentences again.` },
  ];
  r.sentences.forEach((s, i) => {
    steps.push({ type: "repeat", part: "Listen and Repeat", text: s, answerSec: i < 3 ? 8 : i < 5 ? 10 : 12 });
  });
  steps.push(
    { type: "card", part: "Take an Interview", card: { kind: "text", head: "Take an Interview", title: "Task 2", body: iv.context + " You will have 45 seconds to answer each question." } },
    { type: "say", part: "Take an Interview", text: `Take an interview. ${iv.context} The interviewer will ask you four questions. You will have 45 seconds to answer each question. There is no preparation time.` },
  );
  iv.questions.forEach((q) => steps.push({ type: "ask", part: "Take an Interview", text: q, answerSec: 45 }));
  steps.push({ type: "hide_card" }, { type: "say", part: "終了", text: "This is the end of the Speaking section." });
  return { exam: "toefl", title: meta.name, persona: persona(mode), steps };
}
