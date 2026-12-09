// 無料モード: ブラウザの音声認識（Web Speech API）と読み上げ（speechSynthesis）で会話し、
// 頭脳が要る部分（深掘りの質問・採点）だけ、使う人自身の Gemini API キーで呼ぶ。サーバー不要。
// 進行は JARVIS 版（jarvis/ielts_practice.py の Session）と同じ考え方: 台本は台本どおり、深掘りだけモデル。
import { buildScoringPrompt, SCORE_SCHEMA } from "./scoring-prompt.js";

const SPEED = Number(new URLSearchParams(location.search).get("speed")) || 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const words = (t) => (String(t || "").match(/[A-Za-z']+/g) || []).length;
const REPEAT_RE = /\b(repeat|say (that|it) again|pardon|once more)\b/i;
const STOP_RE = /\b(stop|end|finish) the (test|practice|exam)\b/i;
const NEG_RE = /\b(no|not|don't|doesn't|never|isn't|wasn't|can't)\b/i;
const ACKS = ["I see.", "Right.", "OK.", "Thank you."];

export const FREE_MODEL_DEFAULT = "gemini-3.8-flash";
export const LANG = { ielts: "en-GB", eiken2: "en-US", eikenp1: "en-US", toefl: "en-US" };

export function freeModeSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition) && "speechSynthesis" in window;
}

// ---------- Gemini (called straight from the browser with the user's own key) ----------
const stripAP = (o) => (Array.isArray(o) ? o.map(stripAP) : o && typeof o === "object"
  ? Object.fromEntries(Object.entries(o).filter(([k]) => k !== "additionalProperties").map(([k, v]) => [k, stripAP(v)])) : o);

export async function gemini({ key, model = FREE_MODEL_DEFAULT, system, user, schema, maxTokens = 2048 }) {
  const generationConfig = { maxOutputTokens: maxTokens, temperature: schema ? 0.2 : 0.6 };
  if (schema) generationConfig.responseFormat = { text: { mimeType: "APPLICATION_JSON", schema: stripAP(schema) } };
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: "user", parts: [{ text: user }] }], generationConfig }),
  });
  const data = await r.json().catch(() => ({}));
  if (r.status === 429) throw new Error("Gemini の無料枠の回数制限に達しました。少し待ってからもう一度試してください。");
  if (!r.ok) throw new Error(`Gemini ${r.status}: ${data.error?.message || ""}`.slice(0, 300));
  return (data.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
}

export async function scoreWithGemini(body, key, model) {
  const { system, user } = buildScoringPrompt(body);
  const text = await gemini({ key, model, system, user, schema: SCORE_SCHEMA, maxTokens: 8192 });
  return { ...JSON.parse(text), scored_by: `gemini:${model || FREE_MODEL_DEFAULT}（無料モード）` };
}

// ---------- Browser voice I/O ----------
export const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

// iPhone / iPad の Safari は、ボタンを押したその場（await より前）で一度 speak() しないと、
// あとから読み上げても音が出ない。開始ボタンの処理の最初で呼ぶ。
export function unlockSpeech() {
  if (!("speechSynthesis" in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    speechSynthesis.speak(u);
    speechSynthesis.getVoices(); // 声の一覧を先に読み込ませる（iOS は非同期）
  } catch {}
}
if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.addEventListener?.("voiceschanged", () => {}); }
export class BrowserIO {
  constructor({ lang = "en-GB", key, model, onStatus = () => {}, onInterim = () => {}, onTimer = () => {}, onSpeaking = () => {} }) {
    Object.assign(this, { lang, key, model, onStatus, onInterim, onTimer, onSpeaking });
    this.aborted = false;
    this.rec = null;
  }

  now() { return Date.now() / 1000; }

  pickVoice() {
    const vs = speechSynthesis.getVoices().filter((v) => v.lang?.replace("_", "-").startsWith(this.lang));
    return vs.find((v) => /natural|neural|premium|enhanced|google/i.test(v.name)) || vs[0] || null;
  }

  async speak(text) {
    if (this.aborted) return;
    // 聞き取りが残っていると iOS では読み上げの音が出ないので、確実に止める
    try { this.rec?.abort(); } catch {}
    this.rec = null;
    this.onSpeaking(true);
    // Chrome cuts long utterances, so speak sentence by sentence.
    const parts = String(text).match(/[^.?!]+[.?!]*\s*/g) || [text];
    for (const p of parts) {
      if (this.aborted) break;
      await new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(p.trim());
        u.lang = this.lang;
        const v = this.pickVoice();
        if (v) u.voice = v;
        u.rate = 0.95;
        u.onend = resolve; u.onerror = resolve;
        if (speechSynthesis.paused) speechSynthesis.resume(); // iOS で止まったままになることがある
        speechSynthesis.speak(u);
        setTimeout(resolve, (2000 + p.length * 120) / SPEED); // safety net
      });
    }
    this.onSpeaking(false);
    await sleep(150 / SPEED);
  }

  // Listen until the candidate has been silent for silenceEnd seconds (or limits). Returns {text, sec, total}.
  listen({ maxSec = 60, startTimeout = 15, silenceEnd = 1.8 } = {}) {
    if (this.aborted) return Promise.resolve({ text: "", sec: 0, total: 0 });
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    return new Promise((resolve) => {
      const t0 = Date.now();
      const finals = [];
      let interim = "", first = 0, last = 0, done = false;
      const startRec = () => {
        const rec = new SR();
        this.rec = rec;
        rec.lang = this.lang; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
        rec.onresult = (ev) => {
          interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (r.isFinal) finals.push(r[0].transcript.trim()); else interim += r[0].transcript;
          }
          last = Date.now(); first ||= last;
          this.onInterim((finals.join(" ") + " " + interim).trim());
        };
        rec.onend = () => { if (!done) { try { startRec(); } catch {} } }; // Chrome stops by itself; keep going
        rec.onerror = (e) => { if (e.error === "not-allowed") { done = true; finish(); } };
        try { rec.start(); } catch {}
      };
      const finish = () => {
        done = true;
        clearInterval(iv);
        try { this.rec?.abort(); } catch {}
        const text = (finals.join(" ") + " " + interim).replace(/\s+/g, " ").trim();
        this.onInterim("");
        resolve({ text, sec: first ? (last - first) / 1000 + 0.5 : 0, total: (Date.now() - t0) / 1000 });
      };
      const iv = setInterval(() => {
        const el = Date.now() - t0;
        if (this.aborted) return finish();
        if (!first && el > (startTimeout * 1000) / SPEED) return finish();
        if (first && Date.now() - last > (silenceEnd * 1000) / SPEED) return finish();
        if (el > (maxSec * 1000) / SPEED) return finish();
      }, 100);
      startRec();
    });
  }

  async countdown(sec, label) {
    const end = Date.now() + (sec * 1000) / SPEED;
    while (!this.aborted && Date.now() < end) {
      const left = Math.ceil(((end - Date.now()) * SPEED) / 1000);
      this.onTimer(`${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`, label);
      await sleep(200);
    }
    this.onTimer("", "");
  }

  async llm(system, user) {
    return gemini({ key: this.key, model: this.model, system, user, maxTokens: 200 });
  }

  abort() {
    this.aborted = true;
    try { this.rec?.abort(); } catch {}
    speechSynthesis.cancel();
  }
}

// ---------- Session: plays a paper step by step ----------
export class FreeSession {
  constructor({ paper, mode, io, transcript, onStep = () => {}, onPart = () => {}, onCard = () => {}, onTranscript = () => {}, onAnswerWindow = () => {} }) {
    Object.assign(this, { paper, mode, io, onStep, onPart, onCard, onTranscript, onAnswerWindow });
    this.transcript = transcript || [];
    this.speech = {};
    this.monologueSec = {};
    this.part = "";
    this.stopped = false;
  }

  async say(text) {
    if (this.stopped) return;
    this.transcript.push({ role: "examiner", part: this.part, text });
    this.onTranscript();
    this.io.onStatus("採点官が話しています");
    await this.io.speak(text);
  }

  record(text, sec, target) {
    if (!text) return;
    const e = { role: "candidate", part: this.part, text };
    if (target) e.target = target;
    this.transcript.push(e);
    const w = (this.speech[this.part] ||= [0, 0]);
    w[0] += words(text); w[1] += sec;
    this.onTranscript();
    if (STOP_RE.test(text)) this.stopped = true;
  }

  async hear(opts) {
    if (this.stopped) return "";
    this.io.onStatus("あなたの番です");
    const { text, sec } = await this.io.listen(opts);
    this.record(text, sec);
    return text;
  }

  async ask(q, why = false, opts = {}) {
    await this.say(q);
    let a = await this.hear(opts);
    if (!this.stopped && (!a || (words(a) <= 8 && REPEAT_RE.test(a)))) {
      await this.say(a ? q : `Would you like me to repeat the question? ${q}`);
      a = await this.hear(opts);
    }
    if (why && a && words(a) < 8 && !this.stopped) {
      await this.say(NEG_RE.test(a) ? "Why not?" : "Why?");
      await this.hear(opts);
    }
    return a;
  }

  async window(sec, target) {
    this.onAnswerWindow(sec);
    this.io.onStatus("話してください");
    const { text, sec: spoke } = await this.io.listen({ maxSec: sec, startTimeout: sec, silenceEnd: sec });
    this.onAnswerWindow(0);
    this.record(text, spoke, target);
  }

  async step(s) {
    switch (s.type) {
      case "say": return this.say(s.text);
      case "ask":
        if (s.answerSec) { await this.say(s.text); if (!this.stopped) await this.window(s.answerSec); return; }
        return this.ask(s.text, !!s.why);
      case "repeat": await this.say(s.text); if (!this.stopped) await this.window(s.answerSec, s.text); return;
      case "card": return this.onCard(s.card);
      case "hide_card": return this.onCard(null);
      case "timer": this.io.onStatus(s.label); return this.io.countdown(s.sec, s.label);
      case "monologue": {
        this.io.onStatus(s.label);
        this.onAnswerWindow(s.sec);
        const { text, sec, total } = await this.io.listen({ maxSec: s.sec, startTimeout: 20, silenceEnd: s.endOnSilenceSec || 6 });
        this.onAnswerWindow(0);
        this.monologueSec[this.part] = Math.round(total);
        this.record(text, sec, s.target);
        return;
      }
      case "converse": return s.dynamic ? this.dynamic(s) : this.scripted(s);
    }
  }

  async scripted(s) {
    const start = this.io.now();
    for (const item of s.script || []) {
      if (this.stopped || this.io.now() - start > (s.maxSec || 300) / SPEED) break;
      if (item.say) await this.say(item.say);
      else {
        const a = await this.ask(item.ask, !!item.why);
        if (this.mode === "practice" && a && Math.random() < 0.3) await this.say(ACKS[Math.floor(Math.random() * ACKS.length)]);
      }
    }
    if (s.closing) await this.say(s.closing);
  }

  async dynamic(s) {
    const start = this.io.now();
    let answer = await this.ask(s.opener, false, { maxSec: 90 });
    const history = [["examiner", s.opener], ["candidate", answer]];
    for (let i = 1; i < (s.maxTurns || 7); i++) {
      if (this.stopped || this.io.now() - start > (s.maxSec || 300) / SPEED) break;
      this.io.onStatus("考えています…");
      let next = "";
      try { next = firstSentences(await this.io.llm(...followupPrompt(s, history, this.mode))); } catch (e) { console.warn(e); }
      if (!next || !next.includes("?")) {
        const asked = history.filter((h) => h[0] === "examiner").map((h) => h[1]).join(" ");
        next = (s.pool || []).find((q) => !asked.includes(q));
        if (!next) break;
      }
      answer = await this.ask(next, false, { maxSec: 90 });
      history.push(["examiner", next], ["candidate", answer]);
    }
    if (s.closing) await this.say(s.closing);
  }

  async run() {
    for (const s of this.paper.steps) {
      if (this.stopped) break;
      if (s.part) { this.part = s.part; this.onPart(s.part); }
      this.onStep(s);
      await this.step(s);
    }
  }

  metrics() {
    const parts = {};
    for (const [p, [w, sec]] of Object.entries(this.speech))
      parts[p] = { words: w, speaking_seconds: Math.round(sec), words_per_minute: sec ? Math.round((w / sec) * 60) : null };
    const m = { parts, monologue_seconds: this.monologueSec, engine: "free (browser speech + Gemini)" };
    const byT = new Map();
    for (const t of this.transcript) if (t.target) byT.set(t.target, `${byT.get(t.target) || ""} ${t.text}`.trim());
    if (byT.size) m.target_accuracy_percent = [...byT].map(([target, said]) => ({ target, said, accuracy: wordAccuracy(target, said) }));
    return m;
  }
}

export function firstSentences(text, n = 2) {
  let t = String(text || "").replace(/\*/g, "").replace(/\s+/g, " ").trim().replace(/^"|"$/g, "");
  t = t.replace(/^(examiner|alex)\s*:\s*/i, "").trim().replace(/^"|"$/g, "");
  const parts = t.match(/[^.?!]+[.?!]+/g) || [t];
  return parts.slice(0, n).map((p) => p.trim()).join(" ").trim();
}

export function wordAccuracy(target, said) {
  const a = String(target).toLowerCase().match(/[a-z']+/g) || [];
  const b = String(said || "").toLowerCase().match(/[a-z']+/g) || [];
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return a.length ? Math.round((dp[a.length][b.length] / a.length) * 100) : null;
}

function followupPrompt(s, history, mode) {
  const convo = history.map(([r, t]) => `${r === "examiner" ? "EXAMINER" : "CANDIDATE"}: ${t || "(no answer)"}`).join("\n");
  const style = mode === "practice" ? "You may start with a very short neutral acknowledgement like 'I see.'" : "Do not comment on, praise or evaluate the answer.";
  const system = `You are a speaking test examiner leading a two-way discussion. Speak natural English.
Your job is to make the candidate develop and justify their ideas. Build on what the candidate actually said:
ask for reasons, examples, comparisons (past and present, young and old people, different countries), consequences,
or offer a counter-view to respond to. If the last answer was well developed, move to a new, more abstract question from the pool.
${style} Never correct their English.
Output ONLY your next turn: at most two short sentences, ending with exactly one question.

Theme: ${s.theme || ""}
Question pool:
${(s.pool || []).map((q) => "- " + q).join("\n")}`;
  return [system, `Conversation so far:\n${convo}\n\nYour next turn as the examiner:`];
}
