// Doubletake — game state, rules and scoring.
//
// Build a sentence from phrase tiles; the sentence only checks out when
// the tiles match the round's one two-way sentence exactly. Score rewards
// speed and punishes hints and wrong tries, but a round can always be
// finished: there is no fail state, only feedback.

const Game = (() => {
  const state = {
    screen: "cover",
    roundIdx: 0,
    placed: [],
    tray: [],
    score: 0,
    elapsed: 0,
    timer: null,
    hintUsed: false,
    wrong: 0,
    feedback: "",
    feedbackKind: "",
    lastRoundScore: 0,
  };

  function shuffled(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stopTimer() {
    if (state.timer !== null) {
      clearInterval(state.timer);
      state.timer = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.timer = setInterval(() => {
      state.elapsed += 1;
      const el = document.getElementById("elapsed");
      if (el) el.textContent = `Time ${state.elapsed}s`;
    }, 1000);
  }

  function setupRound(i) {
    const round = ROUNDS[i];
    state.roundIdx = i;
    state.placed = [];
    state.tray = shuffled(round.tiles.length);
    state.elapsed = 0;
    state.hintUsed = false;
    state.wrong = 0;
    state.feedback = "";
    state.feedbackKind = "";
    state.screen = "round";
    renderRound(state);
    startTimer();
  }

  function start() {
    state.score = 0;
    setupRound(0);
  }

  function place(idx) {
    if (!state.placed.includes(idx)) {
      state.placed.push(idx);
      state.feedback = "";
      state.feedbackKind = "";
      renderRound(state);
    }
  }

  function removeAt(pos) {
    state.placed.splice(pos, 1);
    renderRound(state);
  }

  function clear() {
    state.placed = [];
    state.feedback = "";
    state.feedbackKind = "";
    renderRound(state);
  }

  function hint() {
    if (!state.hintUsed) {
      state.hintUsed = true;
      state.feedback = "The red-outlined amber tile is your hinge — build the sentence around it.";
      state.feedbackKind = "good";
      renderRound(state);
    }
  }

  function check() {
    const round = ROUNDS[state.roundIdx];
    const exact = state.placed.length === round.answer.length &&
      state.placed.every((idx, i) => idx === round.answer[i]);
    if (!exact) {
      state.wrong += 1;
      state.feedback = state.placed.length < round.answer.length
        ? "Not yet — the sentence is not complete. Every answer tile must be placed."
        : "Not yet — that order reads only one way. Try swapping a tile.";
      state.feedbackKind = "bad";
      renderRound(state);
      return;
    }
    stopTimer();
    const timeBonus = Math.max(0, 50 - state.elapsed);
    let points = 100 + timeBonus - (state.hintUsed ? 30 : 0) - 10 * state.wrong;
    points = Math.max(10, points);
    state.lastRoundScore = points;
    state.score += points;
    state.screen = "reveal";
    renderReveal(state);
  }

  function next() {
    if (state.roundIdx + 1 < ROUNDS.length) {
      setupRound(state.roundIdx + 1);
    } else {
      stopTimer();
      state.screen = "final";
      renderFinal(state);
    }
  }

  return { state, start, place, removeAt, clear, hint, check, next };
})();

// Screenshot hooks: ?shot=round presets a half-built round, ?shot=reveal a
// solved one, ?shot=final the end screen — real renders of the same code,
// used only to take the maker's screenshots.
(function boot() {
  const shot = new URLSearchParams(location.search).get("shot");
  const st = Game.state;
  if (shot === "round") {
    const round = ROUNDS[0];
    st.screen = "round";
    st.roundIdx = 0;
    st.placed = [0, 1, 2, 3];
    st.tray = round.tiles.map((_, i) => i);
    st.elapsed = 37;
    st.score = 0;
    st.feedback = "The amber tile is the hinge — it must read both ways.";
    st.feedbackKind = "good";
    renderRound(st);
  } else if (shot === "reveal") {
    st.screen = "reveal";
    st.roundIdx = 0;
    st.lastRoundScore = 128;
    st.score = 128;
    renderReveal(st);
  } else if (shot === "final") {
    st.screen = "final";
    st.score = 642;
    renderFinal(st);
  } else {
    renderCover();
  }
})();
