const breathingDisplay = document.querySelector("#breathing-display");
const breathCount = document.querySelector("#breath-count");
const breathPhase = document.querySelector("#breath-phase");
const breathHint = document.querySelector("#breath-hint");
const breathToggle = document.querySelector("#breath-toggle");

const breathStages = [
  { name: "inhale", label: "breathe in", seconds: 4, hint: "Breathe in gently through your nose" },
  { name: "hold", label: "hold", seconds: 7, hint: "Hold softly, without straining" },
  { name: "exhale", label: "breathe out", seconds: 8, hint: "Slowly breathe out through your mouth" }
];
let breathStageIndex = 0;
let breathSecondsLeft = breathStages[0].seconds;
let breathInterval = null;

function renderBreathing() {
  const stage = breathStages[breathStageIndex];
  breathCount.textContent = breathSecondsLeft;
  breathPhase.textContent = breathInterval ? stage.label : "ready";
  breathingDisplay.dataset.state = breathInterval ? stage.name : "ready";
  breathHint.textContent = breathInterval ? stage.hint : "Ready when you are";
  breathToggle.textContent = breathInterval ? "Pause breathing" : "Start breathing";
}

function stopBreathing() {
  window.clearInterval(breathInterval);
  breathInterval = null;
  renderBreathing();
}

breathToggle.addEventListener("click", () => {
  if (breathInterval) {
    stopBreathing();
    return;
  }

  renderBreathing();
  breathInterval = window.setInterval(() => {
    breathSecondsLeft -= 1;
    if (breathSecondsLeft <= 0) {
      breathStageIndex = (breathStageIndex + 1) % breathStages.length;
      breathSecondsLeft = breathStages[breathStageIndex].seconds;
    }
    renderBreathing();
  }, 1000);
  renderBreathing();
});

document.querySelector("#breath-reset").addEventListener("click", () => {
  window.clearInterval(breathInterval);
  breathInterval = null;
  breathStageIndex = 0;
  breathSecondsLeft = breathStages[0].seconds;
  renderBreathing();
});

const timerDisplay = document.querySelector("#timer-display");
const timerMode = document.querySelector("#timer-mode");
const timerCaption = document.querySelector("#timer-caption");
const timerToggle = document.querySelector("#timer-toggle");
const timerSwitch = document.querySelector("#timer-switch");
const timerRing = document.querySelector("#timer-ring");
const timerModes = {
  focus: { seconds: 25 * 60, label: "FOCUS TIME", action: "Start focus", caption: "You can do this." },
  break: { seconds: 5 * 60, label: "BREAK TIME", action: "Start break", caption: "Let your mind wander." }
};
let timerModeKey = "focus";
let timerSecondsLeft = timerModes.focus.seconds;
let timerInterval = null;

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function renderTimer() {
  const mode = timerModes[timerModeKey];
  timerDisplay.textContent = formatTime(timerSecondsLeft);
  timerDisplay.setAttribute("aria-label", `${Math.floor(timerSecondsLeft / 60)} minutes ${timerSecondsLeft % 60} seconds`);
  timerMode.textContent = mode.label;
  timerCaption.textContent = timerInterval ? "One moment at a time." : mode.caption;
  timerToggle.textContent = timerInterval ? "Pause timer" : mode.action;
  timerSwitch.textContent = timerModeKey === "focus" ? "Take a break" : "Back to focus";
  timerRing.dataset.mode = timerModeKey;
}

function setTimerMode(modeKey) {
  window.clearInterval(timerInterval);
  timerInterval = null;
  timerModeKey = modeKey;
  timerSecondsLeft = timerModes[modeKey].seconds;
  renderTimer();
}

timerToggle.addEventListener("click", () => {
  if (timerInterval) {
    window.clearInterval(timerInterval);
    timerInterval = null;
    renderTimer();
    return;
  }

  timerInterval = window.setInterval(() => {
    timerSecondsLeft -= 1;
    if (timerSecondsLeft <= 0) {
      const completedMode = timerModeKey;
      timerModeKey = completedMode === "focus" ? "break" : "focus";
      timerSecondsLeft = timerModes[timerModeKey].seconds;
      renderTimer();
      timerCaption.textContent = completedMode === "focus" ? "Focus session complete. Take a well-earned pause." : "Break complete. Ready when you are.";
      return;
    }
    renderTimer();
  }, 1000);
  renderTimer();
});

timerSwitch.addEventListener("click", () => {
  setTimerMode(timerModeKey === "focus" ? "break" : "focus");
});

document.querySelector("#timer-reset").addEventListener("click", () => {
  setTimerMode(timerModeKey);
});

const affirmations = [
  "I can take this one step at a time.",
  "Rest is part of how I make progress.",
  "I am allowed to learn at my own pace.",
  "One exam does not define all that I am."
];
let affirmationIndex = 0;
document.querySelector("#affirmation-next").addEventListener("click", () => {
  affirmationIndex = (affirmationIndex + 1) % affirmations.length;
  document.querySelector("#affirmation-text").textContent = affirmations[affirmationIndex];
});

const checkinMessages = {
  overwhelmed: "Try picking just one small next step. The rest can wait for a moment.",
  tired: "A sip of water and a short screen break might be a kind place to start.",
  okay: "That’s good to notice. Keep going at a pace that feels kind to you."
};
document.querySelectorAll(".mood-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mood-button").forEach((option) => option.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", "true");
    document.querySelector("#checkin-response").textContent = checkinMessages[button.dataset.mood];
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderBreathing();
renderTimer();
