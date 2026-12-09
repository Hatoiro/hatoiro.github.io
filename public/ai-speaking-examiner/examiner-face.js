// 採点官の顔と試験室の雰囲気（SVG・オリジナルのイラスト）。外部画像なし。
// update({ talk, hear, activity, t }) を毎フレーム呼ぶと、話す・聞く・メモを取る・考える で表情が変わる。

const LOOKS = {
  ielts: { name: "Alex", role: "IELTS Examiner", skin: "#e9c3a0", hair: "#3b2a20", jacket: "#2f3e55", shirt: "#e8edf3", tie: "#8a2b3a", glasses: true, hairStyle: "short" },
  eiken2: { name: "Emily Clark", role: "英検 面接委員", skin: "#f1cfb2", hair: "#6b4a2e", jacket: "#3c4a3e", shirt: "#f4f1ea", tie: null, glasses: false, hairStyle: "bob" },
  eikenp1: { name: "Emily Clark", role: "英検 面接委員", skin: "#f1cfb2", hair: "#6b4a2e", jacket: "#3c4a3e", shirt: "#f4f1ea", tie: null, glasses: false, hairStyle: "bob" },
  toefl: { name: "Interviewer", role: "TOEFL iBT Speaking", skin: "#c89572", hair: "#1e1a18", jacket: "#24324a", shirt: "#dfe7f1", tie: null, glasses: true, hairStyle: "curly" },
};

const NS = "http://www.w3.org/2000/svg";

function hairPath(style) {
  if (style === "bob") return `<path d="M140 150 C140 70 260 60 262 150 L266 232 C250 246 236 236 236 210 L236 140 C210 120 180 118 166 140 L164 212 C164 236 150 246 136 232 Z" fill="var(--hair)"/>`;
  if (style === "curly") return `<g fill="var(--hair)">${[...Array(11)].map((_, i) => {
    const a = Math.PI * (1.05 + (i / 10) * 0.9), x = 200 + Math.cos(a) * 66, y = 150 + Math.sin(a) * 66;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="20"/>`;
  }).join("")}</g>`;
  return `<path d="M140 156 C134 82 260 70 262 150 C248 118 214 106 196 114 C176 104 150 120 140 156 Z" fill="var(--hair)"/>`;
}

export function createFace(container, examId = "ielts") {
  const L = LOOKS[examId] || LOOKS.ielts;
  container.innerHTML = `
  <svg class="examiner-svg" viewBox="0 0 400 420" xmlns="${NS}" role="img" aria-label="Examiner">
    <defs>
      <radialGradient id="lamp" cx="50%" cy="10%" r="80%">
        <stop offset="0" stop-color="#2a3550"/><stop offset="1" stop-color="#0b0f17"/>
      </radialGradient>
      <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4f3a"/><stop offset="1" stop-color="#4a3627"/></linearGradient>
    </defs>
    <rect width="400" height="420" fill="url(#lamp)"/>
    <!-- room: window blinds + clock -->
    <g opacity=".35">${[...Array(7)].map((_, i) => `<rect x="20" y="${40 + i * 16}" width="90" height="9" rx="2" fill="#40507a"/>`).join("")}</g>
    <g transform="translate(330 70)">
      <circle r="26" fill="#e9eef6" stroke="#9fb0c8" stroke-width="3"/>
      <line class="hand-h" x1="0" y1="0" x2="0" y2="-13" stroke="#1b2333" stroke-width="3" stroke-linecap="round"/>
      <line class="hand-m" x1="0" y1="0" x2="0" y2="-20" stroke="#1b2333" stroke-width="2" stroke-linecap="round"/>
      <circle r="2.5" fill="#c0392b"/>
    </g>
    <g class="body" style="--skin:${L.skin};--hair:${L.hair}">
      <g class="head-g">
        <!-- shoulders & jacket -->
        <path d="M86 420 C90 330 140 300 200 300 C260 300 310 330 314 420 Z" fill="${L.jacket}"/>
        <path d="M170 300 L200 352 L230 300 Z" fill="${L.shirt}"/>
        ${L.tie ? `<path d="M194 312 L206 312 L211 372 L200 386 L189 372 Z" fill="${L.tie}"/>` : ""}
        <rect x="186" y="262" width="28" height="44" rx="10" fill="var(--skin)"/>
        <!-- lanyard badge -->
        <path d="M168 304 L188 372 M232 304 L212 372" stroke="#3d7bd9" stroke-width="3" fill="none"/>
        <rect x="182" y="370" width="36" height="24" rx="3" fill="#f6f8fb"/><rect x="182" y="370" width="36" height="6" rx="2" fill="#3d7bd9"/>
        <g class="head">
          ${L.hairStyle === "bob" ? hairPath("bob") : ""}
          <ellipse cx="200" cy="186" rx="62" ry="78" fill="var(--skin)"/>
          <ellipse cx="139" cy="192" rx="9" ry="15" fill="var(--skin)"/><ellipse cx="261" cy="192" rx="9" ry="15" fill="var(--skin)"/>
          ${L.hairStyle !== "bob" ? hairPath(L.hairStyle) : ""}
          <g class="brows" stroke="var(--hair)" stroke-width="5" stroke-linecap="round" fill="none">
            <path class="brow-l" d="M160 158 Q174 151 188 157"/><path class="brow-r" d="M212 157 Q226 151 240 158"/>
          </g>
          <g class="eyes">
            <g class="eye-l"><ellipse cx="174" cy="180" rx="11" ry="9" fill="#fff"/><circle class="pupil" cx="174" cy="181" r="5.5" fill="#2b2420"/></g>
            <g class="eye-r"><ellipse cx="226" cy="180" rx="11" ry="9" fill="#fff"/><circle class="pupil" cx="226" cy="181" r="5.5" fill="#2b2420"/></g>
            <rect class="lid lid-l" x="160" y="168" width="28" height="0" fill="var(--skin)"/>
            <rect class="lid lid-r" x="212" y="168" width="28" height="0" fill="var(--skin)"/>
          </g>
          ${L.glasses ? `<g stroke="#2a2a2a" stroke-width="3" fill="rgba(200,220,255,.12)">
            <rect x="156" y="166" width="36" height="28" rx="9"/><rect x="208" y="166" width="36" height="28" rx="9"/><path d="M192 178 L208 178" fill="none"/></g>` : ""}
          <path d="M200 192 Q194 214 202 218" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="cheek-l" cx="166" cy="216" rx="11" ry="6" fill="#e58f86" opacity=".18"/>
          <ellipse class="cheek-r" cx="234" cy="216" rx="11" ry="6" fill="#e58f86" opacity=".18"/>
          <g class="mouth-g">
            <ellipse class="mouth" cx="200" cy="236" rx="15" ry="2" fill="#6b2a2a"/>
            <path class="lip" d="M184 235 Q200 241 216 235" stroke="#9c4a44" stroke-width="3" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>
    </g>
    <!-- desk, papers and pen -->
    <rect x="0" y="372" width="400" height="48" fill="url(#desk)"/>
    <g class="papers"><rect x="250" y="360" width="96" height="40" rx="2" fill="#f3efe4" transform="rotate(-4 298 380)"/>
      ${[0, 1, 2, 3].map((i) => `<line x1="262" y1="${368 + i * 7}" x2="${330 - i * 8}" y2="${366 + i * 7}" stroke="#b8b2a2" stroke-width="2"/>`).join("")}</g>
    <g class="pen" transform="translate(320 360) rotate(35)"><rect x="-3" y="-30" width="6" height="34" rx="2" fill="#1d2a44"/><path d="M-3 4 L3 4 L0 10 Z" fill="#c9a227"/></g>
    <g transform="translate(70 384)"><rect x="-46" y="-14" width="92" height="28" rx="3" fill="#1b2333"/>
      <text x="0" y="-1" text-anchor="middle" font-size="11" fill="#e6edf7" font-family="sans-serif">${L.name}</text>
      <text x="0" y="10" text-anchor="middle" font-size="7.5" fill="#8a97ad" font-family="sans-serif">${L.role}</text></g>
    <circle class="rec" cx="380" cy="404" r="5" fill="#f72585" opacity="0"/>
  </svg>`;

  const q = (s) => container.querySelector(s);
  const head = q(".head-g"), mouth = q(".mouth"), lip = q(".lip"), pen = q(".pen"), rec = q(".rec");
  const lids = [q(".lid-l"), q(".lid-r")], pupils = [...container.querySelectorAll(".pupil")];
  const brows = [q(".brow-l"), q(".brow-r")];
  const hh = q(".hand-h"), hm = q(".hand-m");
  let nextBlink = performance.now() + 2000, blinkUntil = 0, nod = 0, lastNod = 0;

  return {
    update({ talk = 0, hear = 0, activity = "", t = performance.now() }) {
      // clock shows real time
      const d = new Date();
      hh.setAttribute("transform", `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2})`);
      hm.setAttribute("transform", `rotate(${d.getMinutes() * 6})`);

      const writing = activity === "timer" || activity === "monologue";
      // mouth
      const open = Math.min(1, talk * 1.6);
      mouth.setAttribute("ry", (2 + open * 11).toFixed(1));
      mouth.setAttribute("rx", (15 - open * 3).toFixed(1));
      lip.setAttribute("opacity", open > 0.15 ? "0" : "1");
      // blink
      if (t > nextBlink) { blinkUntil = t + 130; nextBlink = t + 2500 + Math.random() * 3500; }
      const lidH = t < blinkUntil ? 22 : writing ? 9 : 0;
      lids.forEach((l) => l.setAttribute("height", lidH));
      // gaze: down at papers while writing, at the candidate otherwise, slight drift
      const gx = writing ? 3 : Math.sin(t / 2100) * 1.5, gy = writing ? 4 : hear > 0.05 ? 0.5 : Math.sin(t / 2900);
      pupils.forEach((p, i) => { p.setAttribute("cx", (i ? 226 : 174) + gx); p.setAttribute("cy", 181 + gy); });
      // listening: small nods now and then; eyebrows lift slightly
      if (hear > 0.12 && t - lastNod > 2600 && Math.random() < 0.02) { lastNod = t; nod = 1; }
      nod *= 0.93;
      const sway = Math.sin(t / 1700) * 1.2;
      const tilt = writing ? 4 : sway + talk * Math.sin(t / 120) * 1.5;
      head.setAttribute("transform", `translate(0 ${(writing ? 5 : 0) + Math.sin(nod * Math.PI) * 6}) rotate(${tilt.toFixed(2)} 200 260)`);
      const lift = hear > 0.1 ? -2 : 0;
      brows.forEach((b) => b.setAttribute("transform", `translate(0 ${lift + (writing ? 2 : 0)})`));
      // pen scribbles while writing
      pen.setAttribute("transform", writing
        ? `translate(${296 + Math.sin(t / 90) * 10} ${368 + Math.cos(t / 70) * 2}) rotate(30)`
        : "translate(320 360) rotate(35)");
      rec.setAttribute("opacity", hear > 0.05 ? (0.5 + 0.5 * Math.sin(t / 200)).toFixed(2) : "0");
    },
  };
}
