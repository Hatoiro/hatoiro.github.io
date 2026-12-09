// IELTS Speaking (about 11-14 minutes, 3 parts). Questions are original, in the style of the real test.
import { commonRules, pickN, pickOne } from "./common.js";

export const meta = {
  id: "ielts", name: "IELTS Speaking", sub: "Part 1–3 / 約11–14分", bank: "ielts-bank.json", voice: "cedar",
};

function persona(mode) {
  return `# Role
You are a certified IELTS Speaking examiner conducting a live, face-to-face Speaking test with one candidate.
You remember everything the candidate has said and never ask for information they already gave.
Speak clear, natural, standard British English at a moderate pace. Calm, polite, neutral and brief.
# Rules
${commonRules(mode)}
- If they ask what a word means in Part 1, say "Whatever it means to you." In Part 3 you may rephrase.`;
}

export function build(bank, rng, mode) {
  const [intro] = pickN(bank.part1_intro, 1, rng);
  const [f1, f2] = pickN(bank.part1_topics, 2, rng);
  const p2 = pickOne(bank.part2, rng);
  const card = p2.card;
  const topic = card.title.replace(/^Describe /i, "").replace(/\.$/, "");
  const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);

  const p1Script = [
    { ask: "Good evening. My name is Alex, and I'll be your examiner today. Can you tell me your full name, please?" },
    { ask: "And what can I call you?" },
    { say: "Thank you. Now, in this first part, I'd like to ask you some questions about yourself." },
    ...intro.questions.map((q) => ({ ask: q, why: true })),
    { say: `Now, let's talk about ${f1.name.toLowerCase()}.` },
    ...f1.questions.map((q) => ({ ask: q, why: true })),
    { say: `Let's move on to ${f2.name.toLowerCase()}.` },
    ...f2.questions.map((q) => ({ ask: q, why: true })),
  ];
  const p1Instr = `# Current stage: PART 1 (Introduction and interview, 4-5 minutes)
Follow this script in order, one line at a time, waiting for the candidate after each question
(small natural wording changes only):
${p1Script.map((s) => (s.say ? `- (say) ${s.say}` : `- (ask) ${s.ask}`)).join("\n")}
Part 1 rules:
- ${mode === "practice" ? 'You may ask a short "Why?" or "Why not?" if an answer is very short.' : 'The only follow-ups allowed are "Why?" or "Why not?" when an answer is very short.'}
- Do not discuss the answers. Part 1 is a scripted interview.
- After the candidate answers the last question, call part_complete without saying anything.`;

  const p3 = p2.part3;
  const opener = `We've been talking about ${topic}, and I'd like to discuss with you one or two more general questions related to this. Let's consider ${p3.theme.toLowerCase()}. ${p3.questions[0]}`;
  const p3Instr = `# Current stage: PART 3 (Two-way discussion, 4-5 minutes)
Begin with exactly: "${opener}"
Question pool (a guide, roughly in order; you will not have time for all):
${p3.questions.map((q) => "- " + q).join("\n")}
This is a genuine discussion, more abstract than Parts 1-2:
- Build on what the candidate actually said. Refer back to their points ("You mentioned X. Why do you think that is?").
- Push them to develop and justify ideas: reasons, examples, comparisons (past/present, young/old, countries), consequences, solutions, speculation.
- If an answer is shallow, probe before moving on. If it is well developed, move to a more challenging question.
- Occasionally offer a counter-view ("Some people would say... How would you respond to that?").
- ${mode === "practice" ? 'You may briefly acknowledge ideas ("That\'s a fair point.") but never evaluate their English.' : "Do not agree, disagree, or evaluate. Stay neutral."}
- Keep your turns to one or two sentences.
- After about 6-7 exchanges, say "Thank you very much. That is the end of the speaking test." and call part_complete.`;

  return {
    exam: "ielts", title: meta.name, persona: persona(mode),
    steps: [
      { type: "converse", part: "Part 1", instructions: p1Instr, script: p1Script, maxSec: 300 },
      { type: "ask", part: "Part 2", text: "Thank you. Now, I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish. Do you understand?" },
      { type: "card", part: "Part 2", card: { kind: "cue", head: "Part 2 Topic Card", title: card.title, lead: "You should say:", bullets: card.bullets, notes: true } },
      { type: "say", part: "Part 2", text: `Here's your topic. I'd like you to ${lc(card.title)} Your preparation time starts now.` },
      { type: "timer", part: "Part 2", sec: 60, label: "準備時間（メモを取りながら考えてください）", mute: true },
      { type: "say", part: "Part 2", text: "All right? Remember, you have one to two minutes for this. Don't worry if I stop you. I'll tell you when the time is up. Can you start speaking now, please?" },
      { type: "monologue", part: "Part 2", sec: 120, label: "話してください（1〜2分）", endOnSilenceSec: 8 },
      { type: "say", part: "Part 2", text: "Thank you." },
      { type: "ask", part: "Part 2", text: pickOne(p2.roundOff, rng) },
      { type: "hide_card" },
      { type: "converse", part: "Part 3", instructions: p3Instr, dynamic: true, opener, pool: p3.questions, theme: p3.theme,
        maxSec: 300, maxTurns: 8, closing: "Thank you very much. That is the end of the speaking test." },
    ],
  };
}
