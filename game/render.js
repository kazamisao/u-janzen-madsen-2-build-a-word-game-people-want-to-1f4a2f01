// Doubletake — rendering. Every screen is drawn here from the game state;
// the hinge tile is always shown in amber so the twist is visible at a
// glance, and the reveal splits one sentence into its two meanings.

const ICONS = {
  bank: `<svg viewBox="0 0 120 90"><polygon points="60,6 112,30 8,30" fill="#14264a"/><rect x="14" y="36" width="10" height="34" fill="#0e7c7b"/><rect x="38" y="36" width="10" height="34" fill="#0e7c7b"/><rect x="72" y="36" width="10" height="34" fill="#0e7c7b"/><rect x="96" y="36" width="10" height="34" fill="#0e7c7b"/><rect x="6" y="72" width="108" height="8" fill="#14264a"/><text x="60" y="28" font-size="17" font-weight="bold" fill="#fdf6e9" text-anchor="middle">$</text></svg>`,
  river: `<svg viewBox="0 0 120 90"><path d="M4 62 Q 30 44, 56 60 T 116 56" stroke="#0e7c7b" stroke-width="7" fill="none"/><path d="M4 76 Q 30 60, 56 74 T 116 70" stroke="#14264a" stroke-width="7" fill="none"/><path d="M6 50 L 60 14 L 114 50" stroke="#c1272d" stroke-width="6" fill="none"/></svg>`,
  flower: `<svg viewBox="0 0 120 90"><line x1="60" y1="46" x2="60" y2="84" stroke="#0e7c7b" stroke-width="6"/><path d="M60 70 Q 40 62, 34 74 Q 48 80, 60 74" fill="#0e7c7b"/><circle cx="60" cy="22" r="10" fill="#f2a007"/><circle cx="42" cy="32" r="10" fill="#c1272d"/><circle cx="78" cy="32" r="10" fill="#c1272d"/><circle cx="48" cy="46" r="10" fill="#e8a317"/><circle cx="72" cy="46" r="10" fill="#e8a317"/><circle cx="60" cy="34" r="8" fill="#14264a"/></svg>`,
  spring: `<svg viewBox="0 0 120 90"><path d="M60 6 C 60 6, 38 34, 38 50 a22 22 0 0 0 44 0 C 82 34, 60 6, 60 6 Z" fill="#0e7c7b"/><ellipse cx="60" cy="80" rx="34" ry="6" fill="none" stroke="#14264a" stroke-width="4"/><ellipse cx="60" cy="70" rx="20" ry="4" fill="none" stroke="#14264a" stroke-width="3"/></svg>`,
  bird: `<svg viewBox="0 0 120 90"><ellipse cx="48" cy="40" rx="26" ry="13" fill="#14264a"/><path d="M68 34 Q 86 10, 96 14" stroke="#14264a" stroke-width="6" fill="none"/><polygon points="96,14 110,18 96,22" fill="#f2a007"/><line x1="42" y1="52" x2="40" y2="84" stroke="#14264a" stroke-width="4"/><line x1="54" y1="52" x2="56" y2="84" stroke="#14264a" stroke-width="4"/><circle cx="90" cy="15" r="3" fill="#fdf6e9"/></svg>`,
  crane: `<svg viewBox="0 0 120 90"><rect x="18" y="14" width="8" height="70" fill="#14264a"/><rect x="18" y="10" width="88" height="8" fill="#14264a"/><line x1="26" y1="14" x2="70" y2="44" stroke="#14264a" stroke-width="3"/><line x1="92" y1="18" x2="92" y2="44" stroke="#c1272d" stroke-width="4"/><rect x="80" y="44" width="24" height="16" fill="#f2a007"/><rect x="8" y="82" width="30" height="6" fill="#14264a"/></svg>`,
  bat: `<svg viewBox="0 0 120 90"><line x1="10" y1="6" x2="110" y2="6" stroke="#14264a" stroke-width="5"/><path d="M60 8 L 54 22 Q 40 10, 22 22 Q 34 30, 30 42 Q 46 40, 52 50 L 60 40 L 68 50 Q 74 40, 90 42 Q 86 30, 98 22 Q 80 10, 66 22 Z" fill="#14264a"/><circle cx="55" cy="30" r="2.6" fill="#f2a007"/><circle cx="65" cy="30" r="2.6" fill="#f2a007"/></svg>`,
  baseball: `<svg viewBox="0 0 120 90"><rect x="52" y="8" width="13" height="62" rx="6" transform="rotate(28 58 39)" fill="#c1272d"/><circle cx="34" cy="62" r="16" fill="#fff" stroke="#14264a" stroke-width="3"/><path d="M24 50 Q 34 62, 24 74 M44 50 Q 34 62, 44 74" stroke="#c1272d" stroke-width="3" fill="none"/></svg>`,
  star: `<svg viewBox="0 0 120 90"><polygon points="60,6 74,34 104,36 80,54 88,84 60,67 32,84 40,54 16,36 46,34" fill="#f2a007" stroke="#8a5a00" stroke-width="3"/></svg>`,
  spotlight: `<svg viewBox="0 0 120 90"><polygon points="60,4 68,20 86,21 72,31 76,48 60,39 44,48 48,31 34,21 52,20" fill="#f2a007"/><polygon points="38,52 56,52 44,86 24,86" fill="#0e7c7b" opacity="0.55"/><polygon points="64,52 82,52 96,86 76,86" fill="#0e7c7b" opacity="0.55"/><rect x="14" y="84" width="92" height="5" fill="#14264a"/></svg>`,
  calm: `<svg viewBox="0 0 120 90"><circle cx="60" cy="45" r="34" fill="#f2a007"/><circle cx="48" cy="38" r="4.5" fill="#14264a"/><circle cx="72" cy="38" r="4.5" fill="#14264a"/><path d="M44 54 Q 60 68, 76 54" stroke="#14264a" stroke-width="5" fill="none"/></svg>`,
  cross: `<svg viewBox="0 0 120 90"><circle cx="60" cy="45" r="36" fill="#fff" stroke="#0e7c7b" stroke-width="5"/><rect x="52" y="24" width="16" height="42" fill="#c1272d"/><rect x="39" y="37" width="42" height="16" fill="#c1272d"/></svg>`,
};

function tileLabel(round, idx) {
  return round.tiles[idx];
}

function sentenceChips(round, placed) {
  if (placed.length === 0) {
    return `<span class="placeholder">Click the tiles below to build your sentence…</span>`;
  }
  return placed.map((idx, pos) =>
    `<button class="tile${idx === round.hinge ? " hinge" : ""}" onclick="Game.removeAt(${pos})" title="Click to take back">${tileLabel(round, idx)}</button>`
  ).join("");
}

function sentenceText(round) {
  return round.answer.map((idx) =>
    idx === round.hinge
      ? `<span class="hinge-word">${tileLabel(round, idx)}</span>`
      : tileLabel(round, idx)
  ).join(" ");
}

function renderCover() {
  const demo = ROUNDS[0];
  document.getElementById("app").innerHTML = `
    <h1 class="logo">DOUBLE<span class="take">TAKE</span></h1>
    <p class="rule">Write <u>one</u> sentence that reads <u>two</u> ways.</p>
    <p class="sub">Every round hides a <b>hinge word</b> — one word with two meanings.
    Build the sentence, and the game splits it into both readings.</p>
    <div class="example">
      <p class="sentence">${sentenceText(demo)}</p>
      <div class="mini-meanings">
        <div class="mini"><b>MEANING 1 · MONEY</b>She visited the financial bank and withdrew some cash.</div>
        <div class="mini"><b>MEANING 2 · RIVER</b>She sat on the river bank and enjoyed the quiet.</div>
      </div>
    </div>
    <div class="howto">
      <div><b>1 · BUILD</b>Click phrase tiles to line up one sentence.</div>
      <div><b>2 · HINGE</b>The amber tile is the hinge word. It must fit both meanings.</div>
      <div><b>3 · SCORE</b>Fast, hint-free sentences earn the most. 6 rounds.</div>
    </div>
    <p class="center"><button class="primary big" onclick="Game.start()">Start playing</button></p>`;
}

function renderRound(state) {
  const round = ROUNDS[state.roundIdx];
  const used = new Set(state.placed);
  const tray = state.tray.map((idx) =>
    `<button class="tile${idx === round.hinge ? " hinge" : ""}${state.hintUsed && idx === round.hinge ? " hinted" : ""}"
       ${used.has(idx) ? "disabled" : ""} onclick="Game.place(${idx})">${tileLabel(round, idx)}</button>`
  ).join("");
  document.getElementById("app").innerHTML = `
    <div class="topbar">
      <span>Round ${state.roundIdx + 1} of ${ROUNDS.length}</span>
      <span id="elapsed">Time ${state.elapsed}s</span>
      <span class="score">Score ${state.score}</span>
    </div>
    <div class="clue"><small>CLUE</small>${round.clue}</div>
    <div class="sentence-line">${sentenceChips(round, state.placed)}</div>
    <div class="tray">${tray}</div>
    <div class="controls">
      <button class="primary" onclick="Game.check()">Check sentence</button>
      <button onclick="Game.hint()">Hint (−30)</button>
      <button class="ghost" onclick="Game.clear()">Clear</button>
    </div>
    <p class="feedback ${state.feedbackKind}">${state.feedback}</p>`;
}

function renderReveal(state) {
  const round = ROUNDS[state.roundIdx];
  const [m1, m2] = round.meanings;
  document.getElementById("app").innerHTML = `
    <div class="topbar">
      <span>Round ${state.roundIdx + 1} of ${ROUNDS.length} — solved!</span>
      <span class="score">Score ${state.score}</span>
    </div>
    <p class="rule">One sentence, <span class="hinge-word">two meanings</span>:</p>
    <div class="reveal-sentence">${sentenceText(round)}</div>
    <div class="panels">
      <div class="panel"><h2>MEANING 1</h2><h3>${m1.tag}</h3>${ICONS[m1.icon]}<p>${m1.text}</p></div>
      <div class="panel"><h2>MEANING 2</h2><h3>${m2.tag}</h3>${ICONS[m2.icon]}<p>${m2.text}</p></div>
    </div>
    <p class="round-score">+${state.lastRoundScore} points this round</p>
    <p class="center"><button class="primary big" onclick="Game.next()">${state.roundIdx + 1 < ROUNDS.length ? "Next round" : "See final score"}</button></p>`;
}

function renderFinal(state) {
  const made = ROUNDS.map((round) => `<div>${sentenceText(round)}</div>`).join("");
  document.getElementById("app").innerHTML = `
    <h1 class="logo">DOUBLE<span class="take">TAKE</span></h1>
    <p class="final-score">${state.score} points</p>
    <p class="final-sub">You built ${ROUNDS.length} sentences that each read two ways.
    The amber word in every sentence is the hinge that holds both meanings.</p>
    <div class="made-list">${made}</div>
    <p class="center"><button class="primary big" onclick="Game.start()">Play again</button></p>`;
}
