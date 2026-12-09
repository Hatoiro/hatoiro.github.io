// Browser client: WebRTC to the OpenAI Realtime API + a step runner that plays an exam "paper"
// (see public/exams/common.js for the step types). The same papers drive the local JARVIS mode.
import { EXAMS, buildPaper } from "./exams/index.js";
import { buildChatPrompt } from "./scoring-prompt.js";
import { createFace } from "./examiner-face.js";
import { BrowserIO, FreeSession, LANG, freeModeSupported, scoreWithGemini, unlockSpeech, IS_IOS } from "./free-engine.js";

const $ = (id) => document.getElementById(id);
// ?speed=20 shortens every timer (for automated tests only).
const SPEED = Number(new URLSearchParams(location.search).get("speed")) || 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const words = (t) => (String(t || "").match(/[A-Za-z']+/g) || []).length;
const REPEAT_RE = /\b(repeat|say (that|it) again|pardon|once more)\b/i;
const NEG_RE = /\b(no|not|don't|doesn't|never|isn't|wasn't|can't)\b/i;

const PART_TOOL = {
  type: "function",
  name: "part_complete",
  description: "Call when the current stage of the speaking test is finished.",
  parameters: { type: "object", properties: {}, additionalProperties: false },
};

let S; // session state
function freshState() {
  return {
    pc: null, dc: null, micStream: null, micTrack: null, analysers: {},
    exam: null, paper: null, mode: "exam", part: "",
    transcript: [], byItem: new Map(), handlers: {},
    userSpeaking: false, lastSpeechAt: 0, speechStartMs: 0, partAtSpeech: "", targetAtSpeech: null, currentTarget: null,
    speech: {}, testStart: 0, clockTimer: null, timers: [], finished: false, aborted: false,
  };
}

// ---------- UI ----------
function show(view) { for (const v of ["startView", "liveView", "resultView"]) $(v).hidden = v !== view; document.body.dataset.view = view; scrollTo(0, 0); }
function setStatus(t) { $("status").textContent = t; }
function setPart(p) { S.part = p; $("stageLabel").textContent = `${S.exam.name} — ${p}`; }
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderExamOptions() {
  const saved = localStorage.getItem("exam") || "ielts";
  $("examGrid").innerHTML = EXAMS.map((e) => `
    <label class="exam-opt ${e.id === saved ? "active" : ""}"><input type="radio" name="exam" value="${esc(e.id)}" ${e.id === saved ? "checked" : ""}/>
      <b>${esc(e.name)}</b><small>${esc(e.sub)}</small></label>`).join("");
  $("examGrid").onchange = () => {
    document.querySelectorAll(".exam-opt").forEach((l) => l.classList.toggle("active", l.querySelector("input").checked));
    localStorage.setItem("exam", document.querySelector("input[name=exam]:checked").value);
  };
}

function renderCaptions(box = $("captionsBox")) {
  let last = "";
  box.innerHTML = "";
  for (const t of S.transcript) {
    if (t.part !== last) { const h = document.createElement("div"); h.className = "part"; h.textContent = t.part; box.appendChild(h); last = t.part; }
    const d = document.createElement("div");
    d.className = t.role === "examiner" ? "ex" : "me";
    d.textContent = (t.role === "examiner" ? "Examiner: " : "You: ") + (t.text || "…");
    box.appendChild(d);
  }
  box.scrollTop = box.scrollHeight;
}

function renderCard(card) {
  const panels = (ps) => `<div class="panels">${ps.map((p, i) => `<div class="panel"><span>${i + 1}</span>${esc(p)}</div>`).join("")}</div>`;
  let h = `<div class="cue-head">${esc(card.head)}</div>`;
  if (card.kind === "cue") {
    h += `<h3>${esc(card.title)}</h3><p>${esc(card.lead)}</p><ul>${card.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
  } else if (card.kind === "eiken2") {
    h += `<h3>${esc(card.title)}</h3><p class="passage">${esc(card.passage)}</p>
      <p class="small">Your story should begin with the following sentence:<br><b>${esc(card.first)}</b></p>${panels(card.panels)}`;
  } else if (card.kind === "eikenp1") {
    h += `<p class="small">${esc(card.instruction)}</p><p><b>${esc(card.first)}</b></p>${panels(card.panels)}`;
  } else {
    h += `<h3>${esc(card.title)}</h3><p>${esc(card.body)}</p>`;
  }
  $("cueBody").innerHTML = h;
  $("notes").hidden = !card.notes;
  $("cueCard").hidden = false;
  $("cueCard").classList.toggle("wide", card.kind === "eiken2" || card.kind === "eikenp1");
}

function countdown(sec, el, label = "") {
  const end = Date.now() + (sec * 1000) / SPEED;
  let iv;
  const p = new Promise((resolve) => {
    iv = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      el.textContent = `${label}${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (left <= 0 || S.aborted) { clearInterval(iv); resolve(); }
    }, 200);
    S.timers.push(iv);
  });
  p.cancel = () => clearInterval(iv);
  return p;
}

// ---------- Realtime plumbing ----------
function sendEvent(ev) { if (S.dc?.readyState === "open") S.dc.send(JSON.stringify(ev)); }
function setMic(on) { if (S.micTrack) S.micTrack.enabled = on; $("muteBtn").textContent = on ? "マイク：ON" : "マイク：OFF"; }

// Resolve when an event of `name` arrives (optionally matching `filter`), or null after timeoutMs.
function once(name, filter = () => true, timeoutMs = 0) {
  return new Promise((resolve) => {
    let t;
    const h = (detail) => { if (!filter(detail)) return false; clearTimeout(t); resolve(detail); return true; };
    (S.handlers[name] ||= new Set()).add(h);
    if (timeoutMs) t = setTimeout(() => { S.handlers[name].delete(h); resolve(null); }, timeoutMs);
  });
}
function emit(name, detail) {
  for (const h of [...(S.handlers[name] || [])]) if (h(detail)) S.handlers[name].delete(h);
}

async function connect(voice) {
  const r = await fetch("api/session", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ voice }) });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || "session error");
  const pc = new RTCPeerConnection();
  S.pc = pc;
  pc.ontrack = (e) => { $("remoteAudio").srcObject = e.streams[0]; attachAnalyser("examiner", e.streams[0]); };
  S.micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  S.micTrack = S.micStream.getAudioTracks()[0];
  pc.addTrack(S.micTrack, S.micStream);
  attachAnalyser("me", S.micStream);
  const dc = pc.createDataChannel("oai-events");
  S.dc = dc;
  dc.onmessage = (m) => onServerEvent(JSON.parse(m.data));
  const opened = new Promise((res) => (dc.onopen = res));
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  const sdp = await fetch("https://api.openai.com/v1/realtime/calls", {
    method: "POST", body: offer.sdp, headers: { Authorization: `Bearer ${data.value}`, "Content-Type": "application/sdp" },
  });
  if (!sdp.ok) throw new Error("WebRTC接続に失敗: " + (await sdp.text()).slice(0, 300));
  await pc.setRemoteDescription({ type: "answer", sdp: await sdp.text() });
  await opened;
  sendEvent({ type: "session.update", session: { type: "realtime", instructions: S.paper.persona, tools: [PART_TOOL], tool_choice: "auto" } });
}

function onServerEvent(ev) {
  switch (ev.type) {
    case "input_audio_buffer.speech_started":
      S.userSpeaking = true; S.lastSpeechAt = Date.now();
      S.speechStartMs = ev.audio_start_ms ?? 0;
      S.partAtSpeech = S.part; S.targetAtSpeech = S.currentTarget;
      emit("speech_started");
      break;
    case "input_audio_buffer.speech_stopped": {
      S.userSpeaking = false; S.lastSpeechAt = Date.now();
      const sec = Math.max(0, ((ev.audio_end_ms ?? 0) - S.speechStartMs) / 1000);
      S.speech[S.partAtSpeech] = (S.speech[S.partAtSpeech] || 0) + sec;
      break;
    }
    case "input_audio_buffer.committed": {
      const e = { role: "candidate", part: S.partAtSpeech || S.part, text: "", itemId: ev.item_id };
      if (S.targetAtSpeech) e.target = S.targetAtSpeech;
      S.transcript.push(e); S.byItem.set(ev.item_id, e); renderCaptions();
      emit("commit", ev.item_id);
      break;
    }
    case "conversation.item.input_audio_transcription.completed": {
      const e = S.byItem.get(ev.item_id);
      if (e) { e.text = (ev.transcript || "").trim(); renderCaptions(); }
      emit("transcript", { itemId: ev.item_id, text: e?.text || "" });
      break;
    }
    case "response.created": setStatus("採点官が話しています"); break;
    case "response.output_audio_transcript.delta": {
      let e = S.byItem.get(ev.item_id);
      if (!e) { e = { role: "examiner", part: S.part, text: "", itemId: ev.item_id }; S.transcript.push(e); S.byItem.set(ev.item_id, e); }
      e.text += ev.delta; renderCaptions();
      break;
    }
    case "response.done": {
      const call = (ev.response?.output || []).find((o) => o.type === "function_call" && o.name === "part_complete");
      if (call) sendEvent({ type: "conversation.item.create", item: { type: "function_call_output", call_id: call.call_id, output: "{\"ok\":true}" } });
      emit("response_done", { ev, partComplete: !!call });
      break;
    }
    case "error": console.error("Realtime error", ev.error); break;
  }
}

// ---------- Primitives ----------
async function examinerQuiet() {
  await sleep(250);
  const until = Date.now() + 20000;
  let quietSince = 0;
  while (Date.now() < until && !S.aborted) {
    const quiet = level(S.analysers.examiner) < 0.03;
    if (quiet) { quietSince ||= Date.now(); if (Date.now() - quietSince > 450) return; } else quietSince = 0;
    await sleep(50);
  }
}

async function speakExact(text) {
  const done = once("response_done");
  sendEvent({
    type: "response.create",
    response: {
      instructions: `${S.paper.persona}\n\nSay exactly the following words, with natural intonation, and nothing else. Then stop.\n"${text}"`,
      tool_choice: "none",
    },
  });
  await done;
  await examinerQuiet();
}

function respond() { sendEvent({ type: "response.create" }); }

// Wait for one candidate answer; returns the transcript text ("" if not transcribed, null for silence).
async function waitAnswer(timeoutMs = 25000) {
  setStatus("あなたの番です");
  const itemId = await once("commit", () => true, timeoutMs / SPEED);
  if (!itemId) return null;
  const e = S.byItem.get(itemId);
  if (e?.text) return e.text;
  const t = await once("transcript", (d) => d.itemId === itemId, 4000);
  return t?.text ?? "";
}

async function fixedWindow(sec) {
  setStatus("話してください");
  $("answerTimer").hidden = false;
  await countdown(sec, $("answerTimer"), "残り ");
  $("answerTimer").hidden = true;
}

// ---------- Step runner ----------
const RUN = {
  async say(s) { await speakExact(s.text); },

  async ask(s) {
    await speakExact(s.text);
    if (s.answerSec) return fixedWindow(s.answerSec);
    let a = await waitAnswer();
    if (a === null || (a && words(a) <= 8 && REPEAT_RE.test(a))) {
      await speakExact(a === null ? `Would you like me to repeat the question? ${s.text}` : s.text);
      a = await waitAnswer();
    }
    if (a && s.why && words(a) < 8) {
      await speakExact(NEG_RE.test(a) ? "Why not?" : "Why?");
      await waitAnswer();
    }
  },

  async repeat(s) {
    S.currentTarget = s.text;
    await speakExact(s.text);
    await fixedWindow(s.answerSec);
    S.currentTarget = null;
  },

  async card(s) { renderCard(s.card); },
  async hide_card() { $("cueCard").hidden = true; },

  async timer(s) {
    if (s.mute) setMic(false);
    setStatus(s.label);
    await countdown(s.sec, $("cueTimer"));
    $("cueTimer").textContent = "";
    if (s.mute) setMic(true);
  },

  async monologue(s) {
    S.currentTarget = s.target || null;
    setStatus(s.label);
    $("doneTalkBtn").hidden = false;
    let doneByUser = false;
    $("doneTalkBtn").onclick = () => (doneByUser = true);
    const cd = countdown(s.sec, $("cueTimer"));
    let finished = false;
    cd.then(() => (finished = true));
    const started = Date.now();
    let spoke = false;
    once("speech_started").then(() => (spoke = true));
    while (!finished && !doneByUser && !S.aborted) {
      if (s.endOnSilenceSec && spoke && !S.userSpeaking && Date.now() - S.lastSpeechAt > (s.endOnSilenceSec * 1000) / SPEED) break;
      if (s.endOnSilenceSec && !spoke && Date.now() - started > 20000 / SPEED) break;
      await sleep(200);
    }
    cd.cancel(); $("cueTimer").textContent = ""; $("doneTalkBtn").hidden = true;
    S.monologueSec = { ...(S.monologueSec || {}), [s.part]: Math.round((Date.now() - started) / 1000) };
    await sleep(300);
    S.currentTarget = null;
  },

  // Examiner-led conversation driven by the model, ended by part_complete, maxTurns or time.
  async converse(s) {
    sendEvent({ type: "session.update", session: { type: "realtime", instructions: `${S.paper.persona}\n\n${s.instructions}`, tools: [PART_TOOL], tool_choice: "auto" } });
    const deadline = Date.now() + ((s.maxSec || 300) * 1000) / SPEED;
    let turns = 0;
    respond();
    while (!S.aborted) {
      const r = await Promise.race([
        once("response_done", (d) => d.partComplete).then(() => "complete"),
        once("commit").then(() => "commit"),
      ]);
      if (r === "complete") { await examinerQuiet(); return; }
      turns++;
      if ((s.maxTurns && turns >= s.maxTurns) || Date.now() > deadline) {
        if (s.closing) { await sleep(600); await speakExact(s.closing); }
        return;
      }
      respond();
    }
  },
};

async function runPaper() {
  for (const step of S.paper.steps) {
    if (S.aborted) return;
    if (step.part) setPart(step.part);
    S.activity = step.type;
    await RUN[step.type](step);
  }
  finishTest();
}

// ---------- Audio visualisation ("examiner" orb) ----------
let audioCtx;
function attachAnalyser(name, stream) {
  audioCtx ||= new AudioContext();
  const src = audioCtx.createMediaStreamSource(stream);
  const an = audioCtx.createAnalyser();
  an.fftSize = 512;
  src.connect(an);
  S.analysers[name] = an;
}
function level(an) {
  if (!an) return 0;
  const buf = new Uint8Array(an.fftSize);
  an.getByteTimeDomainData(buf);
  let sum = 0;
  for (const v of buf) sum += ((v - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(sum / buf.length) * 4);
}
let smoothEx = 0, smoothMe = 0, face = null;
function drawOrb(t) {
  const c = $("orb"), g = c.getContext("2d"), W = c.width, H = c.height;
  if (S?.analysers) {
    const ex = S.ttsSpeaking ? 0.25 + 0.25 * Math.abs(Math.sin(t / 90)) : level(S.analysers.examiner);
    smoothEx += (ex - smoothEx) * 0.25;
    smoothMe += (level(S.analysers.me) - smoothMe) * 0.25;
  }
  if (face && !$("face").hidden) { face.update({ talk: smoothEx, hear: smoothMe, activity: S?.activity, t }); requestAnimationFrame(drawOrb); return; }
  g.clearRect(0, 0, W, H);
  const r0 = 90 + smoothEx * 60;
  g.beginPath(); g.arc(W / 2, H / 2, r0 + 30 + smoothMe * 40, 0, Math.PI * 2);
  g.strokeStyle = `rgba(22,163,74,${0.15 + smoothMe * 0.8})`; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.05) {
      const wob = Math.sin(a * (3 + i) + t / (500 - i * 100)) * (4 + smoothEx * 18);
      const x = W / 2 + Math.cos(a) * (r0 + wob - i * 12), y = H / 2 + Math.sin(a) * (r0 + wob - i * 12);
      a === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.strokeStyle = `rgba(228,162,58,${0.9 - i * 0.25})`; g.lineWidth = 2; g.stroke();
  }
  const grad = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, r0);
  grad.addColorStop(0, `rgba(228,162,58,${0.25 + smoothEx * 0.5})`); grad.addColorStop(1, "rgba(228,162,58,0)");
  g.fillStyle = grad; g.beginPath(); g.arc(W / 2, H / 2, r0, 0, Math.PI * 2); g.fill();
  requestAnimationFrame(drawOrb);
}

// ---------- Metrics & scoring ----------
// Share of target words reproduced in order (longest common subsequence).
function wordAccuracy(target, said) {
  const a = String(target).toLowerCase().match(/[a-z']+/g) || [];
  const b = String(said || "").toLowerCase().match(/[a-z']+/g) || [];
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return a.length ? Math.round((dp[a.length][b.length] / a.length) * 100) : null;
}

function metrics() {
  const out = { parts: {} };
  const parts = [...new Set(S.transcript.map((t) => t.part))];
  for (const p of parts) {
    const cand = S.transcript.filter((t) => t.role === "candidate" && t.part === p && t.text);
    const w = cand.reduce((n, t) => n + words(t.text), 0), sec = Math.round(S.speech[p] || 0);
    out.parts[p] = { words: w, speaking_seconds: sec, words_per_minute: sec ? Math.round((w / sec) * 60) : null, answers: cand.length };
  }
  const byTarget = new Map();
  for (const t of S.transcript) if (t.role === "candidate" && t.target) byTarget.set(t.target, `${byTarget.get(t.target) || ""} ${t.text}`);
  if (byTarget.size) out.target_accuracy_percent = [...byTarget].map(([target, said]) => ({ target, said: said.trim(), accuracy: wordAccuracy(target, said) }));
  out.monologue_seconds = S.monologueSec || {};
  out.total_test_seconds = Math.round((Date.now() - S.testStart) / 1000);
  return out;
}

function scoreBody() {
  return {
    exam: S.exam.id,
    transcript: S.transcript.map(({ role, part, text, target }) => ({ role, part, text, ...(target ? { target } : {}) })),
    metrics: S.metricsSnapshot, key: S.paper.key || null,
  };
}

async function scoreTest() {
  show("resultView");
  $("scoring").hidden = false; $("result").innerHTML = "";
  renderCaptions($("fullTranscript"));
  S.metricsSnapshot = S.free ? { ...S.free.metrics(), total_test_seconds: Math.round((Date.now() - S.testStart) / 1000) } : metrics();
  saveHistory(null);
  if (S.transcript.filter((t) => t.role === "candidate" && t.text).length < 2) {
    $("scoring").textContent = "回答が少なすぎるため採点できませんでした。";
    return;
  }
  $("scoring").textContent = "採点中…（10〜60秒ほど）";
  try {
    let s;
    if (S.engine === "free") {
      s = await scoreWithGemini(scoreBody(), S.geminiKey, S.geminiModel);
    } else {
      const r = await fetch("api/score", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(scoreBody()) });
      s = await r.json();
      if (!r.ok) throw new Error(s.error);
    }
    $("scoring").hidden = true;
    renderResult(s);
    saveHistory(s);
  } catch (e) {
    $("scoring").textContent = "自動採点できませんでした（" + e.message + "）。下の「採点用プロンプトをコピー」でチャットに貼って採点できます。";
  }
}

function renderResult(s) {
  $("result").innerHTML = `
    <div class="bands">
      <div class="band overall"><small>Overall</small><b>${esc(s.overall_label)}</b></div>
      ${s.criteria.map((c) => `<div class="band"><small>${esc(c.name)}</small><b>${esc(c.score)}</b><small>/ ${esc(c.max)}</small></div>`).join("")}
    </div>
    <p><b>${esc(s.pass_estimate_ja)}</b></p>
    <p>${esc(s.summary_ja)}</p>
    ${s.criteria.map((c) => `
      <div class="crit"><h3>${esc(c.name)} — ${esc(c.score)} / ${esc(c.max)}</h3>
        <p>${esc(c.justification_ja)}</p>
        ${c.evidence.length ? `<p>${c.evidence.map((q) => `<q>${esc(q)}</q>`).join("　")}</p>` : ""}
        <ul>${c.how_to_improve_ja.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("")}
    <p class="metrics">${esc(s.pronunciation_caveat_ja)}${s.scored_by ? `（採点: ${esc(s.scored_by)}）` : ""}</p>
    <h2>直したい表現</h2>
    <table><tr><th>あなた</th><th>改善例</th><th>ポイント</th></tr>
      ${s.corrections.map((c) => `<tr><td class="del">${esc(c.original)}</td><td class="ins">${esc(c.corrected)}</td><td>${esc(c.note_ja)}</td></tr>`).join("")}
    </table>
    <h2>お手本の言い方</h2>
    ${s.upgraded_answers.map((u) => `<div class="crit"><b>${esc(u.question)}</b><p class="del">${esc(u.candidate_answer)}</p><p class="ins">${esc(u.model_version)}</p></div>`).join("")}`;
}

function saveHistory(s) {
  const h = JSON.parse(localStorage.getItem("history") || "[]");
  const entry = { id: S.testStart, at: new Date(S.testStart).toISOString(), exam: S.exam.name, mode: S.mode, label: s?.overall_label ?? "未採点", body: scoreBody(), score: s };
  const i = h.findIndex((x) => x.id === entry.id);
  if (i >= 0) h[i] = entry; else h.unshift(entry);
  localStorage.setItem("history", JSON.stringify(h.slice(0, 50)));
}

function renderHistory() {
  const h = JSON.parse(localStorage.getItem("history") || "[]").filter((x) => x.label !== undefined);
  $("history").innerHTML = h.length ? "<h3>これまでの結果</h3>" + h.slice(0, 12).map((x) =>
    `<div class="item"><span>${new Date(x.at).toLocaleString("ja-JP")} ・ ${esc(x.exam)}（${x.mode === "practice" ? "練習" : "本番"}）</span><b>${esc(x.label)}</b></div>`).join("") : "";
}

// ---------- Lifecycle ----------
function teardown() {
  S.aborted = true;
  if (S.free) { S.free.stopped = true; S.free.io.abort(); }
  S.timers.forEach((t) => { clearTimeout(t); clearInterval(t); });
  clearInterval(S.clockTimer);
  try { S.dc?.close(); } catch {}
  try { S.pc?.close(); } catch {}
  S.micStream?.getTracks().forEach((t) => t.stop());
}

function finishTest() {
  if (S.finished) return;
  S.finished = true;
  setStatus("お疲れさまでした");
  setTimeout(() => { teardown(); scoreTest(); }, 1500);
}

async function start() {
  // iPhone の Safari は、押したその場で読み上げを一度動かさないと声が出ない（await より前に呼ぶ）
  if (document.querySelector("input[name=engine]:checked").value === "free") unlockSpeech();
  S = freshState();
  S.mode = document.querySelector("input[name=mode]:checked").value;
  S.exam = EXAMS.find((e) => e.id === document.querySelector("input[name=exam]:checked").value);
  audioCtx ||= new AudioContext();
  audioCtx.resume();
  S.engine = document.querySelector("input[name=engine]:checked").value;
  if (S.engine === "free") {
    S.geminiKey = $("geminiKey").value.trim();
    S.geminiModel = $("geminiModel").value.trim() || undefined;
    if (!freeModeSupported()) return freeWarn("このブラウザは音声認識に対応していません。Chrome か Edge で開いてください。");
    if (!S.geminiKey) return freeWarn("Gemini の API キーを入れてください。");
    // キーは「記憶する」にしたときだけ localStorage、それ以外はこのタブの間だけ（sessionStorage）
    if ($("rememberKey").checked) { localStorage.setItem("geminiKey", S.geminiKey); sessionStorage.removeItem("geminiKey"); }
    else { localStorage.removeItem("geminiKey"); sessionStorage.setItem("geminiKey", S.geminiKey); }
    localStorage.setItem("geminiModel", $("geminiModel").value.trim());
  }
  localStorage.setItem("engine", S.engine);
  S.paper = await buildPaper(S.exam.id, S.mode, async (f) => (await fetch("exams/" + f)).json());
  $("captionsBox").hidden = !$("captions").checked;
  $("cueCard").hidden = true; $("notes").value = ""; $("answerTimer").hidden = true;
  show("liveView");
  const look = document.querySelector("input[name=look]:checked").value;
  localStorage.setItem("look", look);
  $("face").hidden = look !== "face"; $("orb").hidden = look === "face";
  if (look === "face") face = createFace($("face"), S.exam.id);
  if (S.engine === "free") return startFree();
  setStatus("接続中…");
  try {
    await connect(S.exam.voice);
  } catch (e) {
    setStatus("接続エラー: " + e.message);
    console.error(e);
    return;
  }
  S.testStart = Date.now();
  S.clockTimer = setInterval(() => {
    const s = Math.floor((Date.now() - S.testStart) / 1000);
    $("clock").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }, 500);
  runPaper().catch((e) => { console.error(e); setStatus("エラー: " + e.message); });
}

function freeWarn(msg) { $("freeWarn").hidden = false; $("freeWarn").textContent = msg; }

// 無料モード: ブラウザ音声 + Gemini。手順は同じ paper を FreeSession が進める。
async function startFree() {
  try { // マイクの許可と、口の動き（輪）の表示用
    S.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // iPhone では、マイクを開いたままだと音声が「通話モード」になり、読み上げが聞こえない（とても小さい）。
    // 許可だけもらってすぐ閉じる（聞き取りはブラウザの音声認識が自分でマイクを使う）。
    if (IS_IOS) { S.micStream.getTracks().forEach((t) => t.stop()); S.micStream = null; }
    else attachAnalyser("me", S.micStream);
  } catch {
    setStatus("マイクが使えません。ブラウザの設定でマイクを許可してください。");
    return;
  }
  const io = new BrowserIO({
    lang: LANG[S.exam.id] || "en-US", key: S.geminiKey, model: S.geminiModel,
    onStatus: setStatus,
    onInterim: (t) => { if (t && $("captions").checked) setStatus("聞き取り中: " + t.slice(-80)); },
    onTimer: (t) => { $("cueTimer").textContent = t; },
    onSpeaking: (b) => { S.ttsSpeaking = b; },
  });
  let stopAnswer = null;
  S.free = new FreeSession({
    paper: S.paper, mode: S.mode, io, transcript: S.transcript,
    onPart: setPart,
    onStep: (st) => (S.activity = st.type),
    onCard: (c) => (c ? renderCard(c) : ($("cueCard").hidden = true)),
    onTranscript: () => renderCaptions(),
    onAnswerWindow: (sec) => {
      stopAnswer?.cancel?.(); $("answerTimer").hidden = !sec;
      if (sec) stopAnswer = countdown(sec, $("answerTimer"), "残り ");
    },
  });
  S.testStart = Date.now();
  S.clockTimer = setInterval(() => {
    const s = Math.floor((Date.now() - S.testStart) / 1000);
    $("clock").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }, 500);
  try {
    await S.free.run();
  } catch (e) {
    console.error(e); setStatus("エラー: " + e.message);
  }
  if (!S.finished) finishTest();
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !$("doneTalkBtn").hidden && document.activeElement?.tagName !== "TEXTAREA") { e.preventDefault(); $("doneTalkBtn").click(); }
});
$("startBtn").onclick = start;
$("againBtn").onclick = () => { show("startView"); renderHistory(); $("clock").textContent = ""; $("stageLabel").textContent = "待機中"; };
$("endBtn").onclick = () => { if (S && !S.finished) { S.finished = true; teardown(); scoreTest(); } };
$("muteBtn").onclick = () => setMic(!S?.micTrack?.enabled);
$("copyPromptBtn").onclick = async () => {
  await navigator.clipboard.writeText(buildChatPrompt(scoreBody()));
  $("copyPromptBtn").textContent = "コピーしました。Claude や Gemini のチャットに貼ってください";
  setTimeout(() => ($("copyPromptBtn").textContent = "採点用プロンプトをコピー（チャットで無料採点）"), 4000);
};

fetch("api/config").then((r) => r.json()).then((c) => {
  // 自分のパソコンでサーバーを動かしているときだけ、有料の OpenAI エンジンも選べる
  $("engineChoice").hidden = false;
  $("engineLegend").firstChild.textContent = "エンジン";
  if (localStorage.getItem("engine") === "realtime") document.querySelector("input[name=engine][value=realtime]").checked = true;
  syncEngine();
  if (!c.hasKey) { $("configWarn").hidden = false; $("configWarn").textContent = "⚠ OPENAI_API_KEY が未設定です（本番エンジンには必要。無料エンジンは不要）。"; }
  $("scoringInfo").textContent = `自動採点（本番エンジン）: ${c.scoring}`;
}).catch(() => { // サーバーなし（静的公開）なら無料エンジンだけ
  document.querySelector("input[name=engine][value=free]").checked = true;
  document.querySelector("input[name=engine][value=realtime]").disabled = true;
  syncEngine();
});
function syncEngine() { $("freeSettings").hidden = document.querySelector("input[name=engine]:checked").value !== "free"; }
document.querySelectorAll("input[name=engine]").forEach((r) => (r.onchange = syncEngine));
$("geminiKey").value = localStorage.getItem("geminiKey") || sessionStorage.getItem("geminiKey") || "";
$("rememberKey").checked = !!localStorage.getItem("geminiKey");
$("forgetBtn").onclick = () => {
  localStorage.removeItem("geminiKey"); sessionStorage.removeItem("geminiKey"); localStorage.removeItem("history");
  $("geminiKey").value = ""; $("rememberKey").checked = false; renderHistory();
  $("forgetBtn").textContent = "消しました";
};
// 別のサイトの中に埋め込まれて開かれたら止める（クリックジャッキング対策）
if (window.top !== window.self) document.body.innerHTML = "<p style='padding:24px'>このページは直接開いてください。</p>";
$("geminiModel").value = localStorage.getItem("geminiModel") || "";
if (localStorage.getItem("look") === "orb") document.querySelector("input[name=look][value=orb]").checked = true;
syncEngine();
S = freshState();
renderExamOptions();
renderHistory();
requestAnimationFrame(drawOrb);
