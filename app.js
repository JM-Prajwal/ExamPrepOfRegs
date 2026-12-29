const STORAGE_KEY = "dgca_regs_flightdeck_v1";

let state = {
  mode: "drill",
  questions: [],
  currentIndex: 0,
  answers: {},
  flagged: new Set(),
  streak: 0,
  timerSeconds: 0,
  timerInterval: null
};

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { mastered: [], mistakes: [], xp: 0 };
  } catch {
    return { mastered: [], mistakes: [], xp: 0 };
  }
}

function saveProgress(prog) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
  updateLobbyStats();
}

function getRank(xp) {
  if (xp >= 1200) return "ATPL Captain ⭐";
  if (xp >= 700) return "Senior First Officer ✈️";
  if (xp >= 350) return "CPL Holder 🛫";
  if (xp >= 120) return "Solo Wings 🦅";
  return "Student Pilot 🎧";
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function populateTopics() {
  const topicSelect = document.getElementById("topicSelect");
  const topics = [...new Set(window.DGCA_QUESTIONS.map(q => q.topic))].sort();
  topics.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t;
    opt.textContent = t;
    topicSelect.appendChild(opt);
  });
}

function updateLobbyStats() {
  const prog = loadProgress();
  document.getElementById("totalLoadedCount").textContent = window.DGCA_QUESTIONS.length;
  document.getElementById("masteredCount").textContent = prog.mastered.length;
  document.getElementById("mistakeCount").textContent = prog.mistakes.length;
  document.getElementById("rankDisplay").textContent = getRank(prog.xp);
  document.getElementById("streakDisplay").textContent = `${state.streak} 🔥`;
}

function startSession(customQuestions = null) {
  const mode = customQuestions ? "drill" : document.getElementById("modeSelect").value;
  const topic = document.getElementById("topicSelect").value;
  const countVal = document.getElementById("countSelect").value;
  const prog = loadProgress();

  let pool = customQuestions ? [...customQuestions] : [...window.DGCA_QUESTIONS];

  if (!customQuestions) {
    if (mode === "mistakes") {
      pool = pool.filter(q => prog.mistakes.includes(q.id));
      if (pool.length === 0) {
        alert("Your Mistake Hangar is empty! Run a Drill or Mock Exam first.");
        return;
      }
    }
    if (topic !== "ALL") {
      pool = pool.filter(q => q.topic === topic);
    }
    pool = shuffle(pool);
    if (countVal !== "ALL") {
      pool = pool.slice(0, parseInt(countVal, 10));
    }
  }

  if (pool.length === 0) {
    alert("No questions match that filter.");
    return;
  }

  state.mode = mode === "mistakes" ? "drill" : mode;
  state.questions = pool;
  state.currentIndex = 0;
  state.answers = {};
  state.flagged = new Set();

  document.getElementById("lobbyScreen").style.display = "none";
  document.getElementById("resultScreen").style.display = "none";
  document.getElementById("quizScreen").style.display = "grid";

  const timerPill = document.getElementById("timerPill");
  clearInterval(state.timerInterval);

  if (state.mode === "exam") {
    timerPill.style.display = "flex";
    state.timerSeconds = Math.max(10, pool.length) * 90; // 1.5 min per question
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
      state.timerSeconds--;
      updateTimerDisplay();
      if (state.timerSeconds <= 0) {
        clearInterval(state.timerInterval);
        finishSession();
      }
    }, 1000);
  } else {
    timerPill.style.display = "none";
  }

  renderQuestion();
}

function updateTimerDisplay() {
  const m = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
  const s = String(state.timerSeconds % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${m}:${s}`;
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  document.getElementById("qTopicTag").textContent = q.topic;
  document.getElementById("qCounter").textContent = `Question ${state.currentIndex + 1} / ${total}`;
  document.getElementById("progressBar").style.width = `${((state.currentIndex + 1) / total) * 100}%`;
  document.getElementById("questionText").textContent = q.q;

  const optsDiv = document.getElementById("optionsContainer");
  optsDiv.innerHTML = "";
  const chosen = state.answers[q.id];
  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="opt-letter">${letters[idx]}.</span><span>${optText}</span>`;

    if (state.mode === "drill" && chosen !== undefined) {
      btn.disabled = true;
      if (idx === q.ans) btn.classList.add("correct");
      else if (idx === chosen) btn.classList.add("wrong");
    } else if (state.mode === "exam" && chosen === idx) {
      btn.classList.add("selected");
    }

    btn.onclick = () => selectOption(idx);
    optsDiv.appendChild(btn);
  });

  const expBox = document.getElementById("explanationBox");
  if (state.mode === "drill" && chosen !== undefined) {
    const isCorrect = chosen === q.ans;
    expBox.style.display = "block";
    expBox.className = `explanation-box ${isCorrect ? "is-correct" : "is-wrong"}`;
    document.getElementById("expStatusBadge").textContent = isCorrect
      ? "✅ Correct! Good airmanship."
      : `❌ Incorrect — Correct Answer is ${letters[q.ans]}`;
    document.getElementById("expRuleRef").textContent = q.ref || "DGCA / ICAO";
    document.getElementById("expText").textContent = q.exp;
    const trapEl = document.getElementById("expTrap");
    if (q.trap) {
      trapEl.style.display = "block";
      trapEl.textContent = `💡 Exam Hook / Trap: ${q.trap}`;
    } else {
      trapEl.style.display = "none";
    }
  } else {
    expBox.style.display = "none";
  }

  document.getElementById("prevBtn").disabled = state.currentIndex === 0;
  const isLast = state.currentIndex === total - 1;
  document.getElementById("nextBtn").style.display = isLast ? "none" : "inline-block";
  document.getElementById("submitExamBtn").style.display = isLast || state.mode === "exam" ? "inline-block" : "none";

  renderPalette();
}

function selectOption(idx) {
  const q = state.questions[state.currentIndex];
  if (state.mode === "drill" && state.answers[q.id] !== undefined) return;

  state.answers[q.id] = idx;

  if (state.mode === "drill") {
    recordResult(q.id, idx === q.ans);
  }
  renderQuestion();
}

function recordResult(qId, isCorrect) {
  const prog = loadProgress();
  if (isCorrect) {
    state.streak++;
    prog.xp += 15;
    if (!prog.mastered.includes(qId)) prog.mastered.push(qId);
    prog.mistakes = prog.mistakes.filter(id => id !== qId);
  } else {
    state.streak = 0;
    if (!prog.mistakes.includes(qId)) prog.mistakes.push(qId);
  }
  saveProgress(prog);
}

function renderPalette() {
  const grid = document.getElementById("paletteGrid");
  grid.innerHTML = "";
  state.questions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "pal-btn";
    btn.textContent = idx + 1;
    if (idx === state.currentIndex) btn.classList.add("current");
    if (state.flagged.has(q.id)) btn.classList.add("flagged");

    const ans = state.answers[q.id];
    if (ans !== undefined) {
      if (state.mode === "drill") {
        btn.classList.add(ans === q.ans ? "correct" : "wrong");
      } else {
        btn.classList.add("answered");
      }
    }
    btn.onclick = () => {
      state.currentIndex = idx;
      renderQuestion();
    };
    grid.appendChild(btn);
  });
}

function finishSession() {
  clearInterval(state.timerInterval);
  document.getElementById("timerPill").style.display = "none";

  let correctCount = 0;
  const wrongList = [];
  const letters = ["A", "B", "C", "D"];

  state.questions.forEach(q => {
    const chosen = state.answers[q.id];
    const isCorrect = chosen === q.ans;
    if (isCorrect) correctCount++;
    else wrongList.push(q);

    if (state.mode === "exam") {
      recordResult(q.id, isCorrect);
    }
  });

  const pct = Math.round((correctCount / state.questions.length) * 100);
  const passed = pct >= 70; // DGCA Pass Mark = 70%

  document.getElementById("quizScreen").style.display = "none";
  document.getElementById("resultScreen").style.display = "block";

  const banner = document.getElementById("resultBanner");
  banner.className = `result-banner ${passed ? "pass" : "fail"}`;
  document.getElementById("resultTitle").textContent = passed
    ? "✈️ CLEARED TO PASS (DGCA ≥ 70%)"
    : "⚠️ GO-AROUND NEEDED (< 70%)";
  document.getElementById("scoreBig").textContent = `${pct}%`;
  document.getElementById("scoreSub").textContent =
    `${correctCount} correct out of ${state.questions.length} • ${wrongList.length} added to Mistake Hangar`;

  const retryBtn = document.getElementById("retryWrongBtn");
  retryBtn.style.display = wrongList.length > 0 ? "inline-block" : "none";
  retryBtn.onclick = () => startSession(wrongList);

  const debrief = document.getElementById("debriefList");
  debrief.innerHTML = "";
  state.questions.forEach((q, i) => {
    const chosen = state.answers[q.id];
    const isCorrect = chosen === q.ans;
    const div = document.createElement("div");
    div.className = `debrief-item ${isCorrect ? "" : "wrong"}`;
    div.innerHTML = `
      <div><strong>Q${i + 1}.</strong> ${q.q}</div>
      <div class="muted" style="margin:0.4rem 0;">
        Your answer: <strong>${chosen !== undefined ? letters[chosen] + ". " + q.options[chosen] : "Unanswered"}</strong> |
        Correct: <strong style="color:var(--green)">${letters[q.ans]}. ${q.options[q.ans]}</strong>
      </div>
      <p style="font-size:0.9rem;">${q.exp}</p>
      ${q.trap ? `<div class="exp-trap" style="margin-top:0.5rem;">💡 ${q.trap}</div>` : ""}
    `;
    debrief.appendChild(div);
  });
}

// Event Listeners
document.getElementById("startBtn").onclick = () => startSession();
document.getElementById("prevBtn").onclick = () => { if (state.currentIndex > 0) { state.currentIndex--; renderQuestion(); } };
document.getElementById("nextBtn").onclick = () => { if (state.currentIndex < state.questions.length - 1) { state.currentIndex++; renderQuestion(); } };
document.getElementById("flagBtn").onclick = () => {
  const id = state.questions[state.currentIndex].id;
  state.flagged.has(id) ? state.flagged.delete(id) : state.flagged.add(id);
  renderPalette();
};
document.getElementById("submitExamBtn").onclick = finishSession;
document.getElementById("quitBtn").onclick = () => {
  clearInterval(state.timerInterval);
  document.getElementById("timerPill").style.display = "none";
  document.getElementById("quizScreen").style.display = "none";
  document.getElementById("lobbyScreen").style.display = "block";
};
document.getElementById("backLobbyBtn").onclick = () => {
  document.getElementById("resultScreen").style.display = "none";
  document.getElementById("lobbyScreen").style.display = "block";
};
document.getElementById("resetProgressBtn").onclick = () => {
  if (confirm("Clear all mastered questions, XP, and Mistake Hangar?")) {
    localStorage.removeItem(STORAGE_KEY);
    state.streak = 0;
    updateLobbyStats();
  }
};

populateTopics();
updateLobbyStats();
