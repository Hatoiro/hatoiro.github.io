// 英検 二次試験（面接）: 2級 と 準1級。問題はオリジナル（公式問題の転載ではない）。
// イラストは画面に「コマごとの場面説明」として表示する（将来は画像生成に置き換え可能）。
import { commonRules, pickOne } from "./common.js";

export const meta2 = { id: "eiken2", name: "英検2級 面接", sub: "音読・Q&A 4問 / 約7分", bank: "eiken-bank.json", voice: "marin" };
export const metaPre1 = { id: "eikenp1", name: "英検準1級 面接", sub: "ナレーション・Q&A 4問 / 約8分", bank: "eiken-bank.json", voice: "marin" };

function persona(mode, grade) {
  return `# Role
You are an Eiken (STEP) Grade ${grade} interview examiner in Japan, conducting the second-stage speaking test with one candidate.
Speak clear, standard English at a slightly slow, even pace, exactly like an Eiken examiner. Polite, calm, neutral.
Follow the official Eiken interview procedure. Use the given lines word for word.
# Rules
${commonRules(mode)}
- If the candidate's answer to an opinion question is only "Yes"/"No" or very short, ask "Why?" or "Why not?" once.
- If the candidate stays silent for a long time, say "Please answer the question." once, then move on.`;
}

function entry(grade) {
  const script = [
    { ask: "Hello. Can I have your card, please?" },
    { ask: "Thank you. My name is Emily Clark. May I have your name, please?" },
    { ask: `Thank you. This is the Grade ${grade} test. OK?` },
    { ask: "How are you today?" },
  ];
  if (grade === "Pre-1") script.push({ ask: "Could you tell me a little about yourself?" });
  return script;
}

function entryInstr(script) {
  return `# Current stage: Entry and greeting (before the test card)
Say these lines in order, one at a time, waiting for the candidate after each:
${script.map((s) => "- " + s.ask).join("\n")}
Give at most one very short neutral reaction to the last answer ("I see."). Then call part_complete without saying anything else.`;
}

const END = [
  { type: "say", part: "終了", text: "All right. This is the end of the test. Could I have the card back, please?" },
  { type: "hide_card" },
  { type: "say", part: "終了", text: "Thank you. You may go now." },
];

export function build2(bank, rng, mode) {
  const s = pickOne(bank.grade2, rng);
  const g = "2";
  const e = entry(g);
  return {
    exam: "eiken2", title: meta2.name, persona: persona(mode, g), key: { q1_model: s.q1_model, passage: s.passage },
    steps: [
      { type: "converse", part: "入室", instructions: entryInstr(e), script: e, maxSec: 90 },
      { type: "card", part: "音読", card: { kind: "eiken2", head: "英検2級 問題カード", title: s.title, passage: s.passage, first: s.first_sentence, panels: s.panels } },
      { type: "say", part: "音読", text: "Thank you. Here's your card. First, please read the passage silently for 20 seconds." },
      { type: "timer", part: "音読", sec: 20, label: "黙読（20秒）", mute: true },
      { type: "say", part: "音読", text: "All right. Now, please read it aloud." },
      { type: "monologue", part: "音読", sec: 75, label: "音読してください", endOnSilenceSec: 3, target: s.passage },
      { type: "ask", part: "No.1", text: `Thank you. Now, I'll ask you four questions. No. 1. ${s.q1}` },
      { type: "say", part: "No.2", text: "No. 2. Now, please look at the pictures and describe the situation. You have 20 seconds to prepare. Your story should begin with the sentence on the card." },
      { type: "timer", part: "No.2", sec: 20, label: "準備（20秒）", mute: true },
      { type: "say", part: "No.2", text: "Please begin." },
      { type: "monologue", part: "No.2", sec: 60, label: "イラストの説明", endOnSilenceSec: 4 },
      { type: "say", part: "No.3", text: "Now, please turn over the card and put it down." },
      { type: "hide_card" },
      { type: "ask", part: "No.3", text: `No. 3. ${s.q3}`, why: true },
      { type: "ask", part: "No.4", text: `No. 4. ${s.q4}`, why: true },
      ...END,
    ],
  };
}

export function buildPre1(bank, rng, mode) {
  const s = pickOne(bank.pre1, rng);
  const g = "Pre-1";
  const e = entry(g);
  return {
    exam: "eikenp1", title: metaPre1.name, persona: persona(mode, g),
    steps: [
      { type: "converse", part: "自由会話", instructions: entryInstr(e), script: e, maxSec: 120 },
      { type: "card", part: "ナレーション", card: { kind: "eikenp1", head: "英検準1級 問題カード", instruction: s.instruction, first: s.first_sentence, panels: s.panels } },
      { type: "say", part: "ナレーション", text: "Now, let's start the test. Here's your card. You have one minute to prepare before you start your narration." },
      { type: "timer", part: "ナレーション", sec: 60, label: "準備（1分）", mute: true },
      { type: "say", part: "ナレーション", text: "All right. Please begin your narration. You have two minutes." },
      { type: "monologue", part: "ナレーション", sec: 120, label: "ナレーション（2分）", endOnSilenceSec: 6 },
      { type: "ask", part: "No.1", text: `Thank you. Now, I'll ask you four questions. No. 1. ${s.no1}` },
      { type: "say", part: "No.2", text: "Now, please turn over the card and put it down." },
      { type: "hide_card" },
      { type: "ask", part: "No.2", text: `No. 2. ${s.no2}`, why: true },
      { type: "ask", part: "No.3", text: `No. 3. ${s.no3}`, why: true },
      { type: "ask", part: "No.4", text: `No. 4. ${s.no4}`, why: true },
      ...END,
    ],
  };
}
