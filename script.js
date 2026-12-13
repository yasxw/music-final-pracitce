"use strict";

const tracks = [
  { composer: "Üzeyir Hacıbəyli", title: "“Leyli və Məcnun” operasından Müqəddimə", videoId: "b_yXEA3RKVA", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Arşın mal alan” operettasına Uvertüra", videoId: "JbZVaH-u67E", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Koroğlu” operasına Uvertüra", videoId: "0jRenI3B2vQ", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Koroğlu” operasından Çənlibel xoru", videoId: "cUNtUBkDV-A", startTime: 0 },
  { composer: "Üzeyir Hacıbəyli", title: "“Sənsiz” romans-qəzəli", videoId: "UMxE0nwS4QA", startTime: 0 },
  { composer: "Müslüm Maqomayev", title: "Radio marşı", videoId: "ETwGTmIu8yg", startTime: 0 },
  { composer: "Müslüm Maqomayev", title: "“Şah İsmayıl” operasına Uvertüra", videoId: "uTo79GgPXYE", startTime: 0 },
  { composer: "Asəf Zeynallı", title: "“Muğamsayağı”", videoId: "aq2ZXn6RbAo", startTime: 0 },
  { composer: "Asəf Zeynallı", title: "“Ölkəm” romansı", videoId: "0ODzI2rouEI", startTime: 0 },
  { composer: "Niyazi", title: "“Rast” simfonik muğamı", videoId: "_VdXhOp6r6o", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Leyli və Məcnun” simfonik poeması", videoId: "F8aAKMBSa5Q", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Yeddi gözəl” baletindən Vals", videoId: "-w3SdpeSP9g", startTime: 0 },
  { composer: "Qara Qarayev", title: "“Yeddi gözəl” baletindən Gözəllər gözəlinin rəqsi", videoId: "9JIPbTuCQK8", startTime: 0 },
  { composer: "Qara Qarayev", title: "“İldırımlı yollarla” baletindən Ehtiraslı qızın rəqsi", videoId: "jl-owo1bi4k", startTime: 0 },
  { composer: "Soltan Hacıbəyov", title: "“Karvan” simfonik lövhəsi", videoId: "u8w9lItR05U", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Nizami” simfoniyası", videoId: "49uzheWq2Lw", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Min bir gecə” baletindən Bağdad bazarı", videoId: "5ilm6yahUfo", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Azərbaycan kapriççiosu”", videoId: "HBv7DWzbMJc", startTime: 0 },
  { composer: "Fikrət Əmirov", title: "“Kürd Ovşarı” simfonik muğamı", videoId: "ubIs9_o6yrU", startTime: 20 },
  { composer: "Hacı Xanməmmədov", title: "Kamança və orkestr üçün Konsert No.2", videoId: "xglo13jg8Ig", startTime: 0 },
  { composer: "Arif Məlikov", title: "“Məhəbbət əfsanəsi” baletindən Türk qızlarının rəqsi", videoId: "Ji9B4lnp8LQ", startTime: 0 },
  { composer: "Xəyyam Mirzəzadə", title: "“Gəzinti”", videoId: "hCgkKlK2kH8", startTime: 0 },
  { composer: "Aqşin Əlizadə", title: "“Cəngi”", videoId: "2SJDAjhzAJ8", startTime: 0 },
  { composer: "Fərəc Qarayev", title: "“Qobustan kölgələri” baletindən giriş", videoId: "xiV1r14cJ5Y", startTime: 0 },
  { composer: "Cavanşir Quliyev", title: "Zurna və orkestr üçün Uvertüra", videoId: "zMc9uawLc5A", startTime: 0 }
];

const composerNames = [...new Set(tracks.map((track) => track.composer))].sort((a, b) => a.localeCompare(b, "az"));
const homeScreen = document.querySelector("#home-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#results-screen");
const composerSelect = document.querySelector("#composer-select");
const composerSearch = document.querySelector("#composer-search");
const titleSelect = document.querySelector("#title-select");
const titleSearch = document.querySelector("#title-search");
const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");
const feedbackBox = document.querySelector("#feedback-box");
const progressInput = document.querySelector("#audio-progress");
const playerHint = document.querySelector("#player-hint");
const videoStage = document.querySelector("#video-stage");

let player = null;
let playerReady = false;
let pendingPlay = false;
let activeSession = [];
let sessionResults = [];
let currentIndex = 0;
let currentTrack = null;
let selectedTitle = "";
let playing = false;
let answered = false;
let sessionMode = "quick";
let reviewMode = false;
let playbackTimer = null;

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function setScreen(screen) {
  homeScreen.hidden = screen !== "home";
  quizScreen.hidden = screen !== "quiz";
  resultsScreen.hidden = screen !== "results";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("youtube-player", {
    width: "320",
    height: "180",
    videoId: tracks[0].videoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      disablekb: 1,
      fs: 0,
      playsinline: 1,
      rel: 0
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
      onError: onPlayerError
    }
  });
}

window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

function onPlayerReady() {
  playerReady = true;
  player.setVolume(100);
  fitPlayerToStage();
  if (currentTrack) cueCurrentTrack();
  if (pendingPlay) {
    pendingPlay = false;
    player.playVideo();
  }
  startPlaybackTimer();
}

function fitPlayerToStage() {
  if (!playerReady || !player || typeof player.getIframe !== "function") return;
  const scale = Math.min(1, videoStage.clientWidth / 320);
  player.getIframe().style.transform = `scale(${scale})`;
}

function onPlayerError() {
  playerHint.textContent = "This track could not be loaded. Please try another question.";
}

function onPlayerStateChange(event) {
  playing = event.data === YT.PlayerState.PLAYING;
  if (playing && currentTrack && player.getCurrentTime() < currentTrack.startTime) {
    player.seekTo(currentTrack.startTime, true);
  }
  document.querySelector("#play-icon").textContent = playing ? "Ⅱ" : "▶";
  document.querySelector("#play-button").setAttribute("aria-label", playing ? "Pause audio" : "Play audio");
  document.querySelector("#equalizer").classList.toggle("playing", playing);
  if (event.data === YT.PlayerState.ENDED) {
    playing = false;
    updatePlaybackUI(Math.max(0, player.getCurrentTime() - (currentTrack ? currentTrack.startTime : 0)));
  }
}

function startPlaybackTimer() {
  if (playbackTimer !== null) window.clearInterval(playbackTimer);
  playbackTimer = window.setInterval(() => {
    if (!playerReady || !player || typeof player.getCurrentTime !== "function") return;
    let seconds = Math.max(0, player.getCurrentTime() || 0);
    if (currentTrack && seconds < currentTrack.startTime && playing) {
      player.seekTo(currentTrack.startTime, true);
      seconds = currentTrack.startTime;
    }
    if (playing && currentTrack && seconds >= currentTrack.startTime + 180) {
      player.pauseVideo();
      player.seekTo(currentTrack.startTime + 180, true);
      seconds = currentTrack.startTime + 180;
      playing = false;
    }
    updatePlaybackUI(currentTrack ? seconds - currentTrack.startTime : 0);
  }, 250);
}

function updatePlaybackUI(seconds) {
  const time = Math.max(0, Math.min(180, Math.floor(seconds)));
  progressInput.value = String(time);
  const percent = (time / 180) * 100;
  progressInput.style.background = `linear-gradient(to right, #f59e0b 0%, #f59e0b ${percent}%, rgba(255,255,255,.12) ${percent}%, rgba(255,255,255,.12) 100%)`;
  document.querySelector("#current-time").textContent = formatTime(time);
}

function cueCurrentTrack() {
  if (!playerReady || !currentTrack) return;
  player.pauseVideo();
  player.cueVideoById({ videoId: currentTrack.videoId, startSeconds: currentTrack.startTime });
  playing = false;
  updatePlaybackUI(0);
}

function populateAnswerSelects() {
  composerSelect.replaceChildren(new Option("Select a composer…", ""));
  composerNames.forEach((composer) => composerSelect.add(new Option(composer, composer)));
  titleSelect.replaceChildren(new Option("Select a piece title…", ""));
  [...tracks]
    .sort((a, b) => a.title.localeCompare(b.title, "az"))
    .forEach((track) => titleSelect.add(new Option(track.title, track.title)));
}

function filterOptions(select, searchTerm) {
  const query = searchTerm.trim().toLocaleLowerCase();
  [...select.options].forEach((option, index) => {
    option.hidden = index !== 0 && !option.textContent.toLocaleLowerCase().includes(query);
  });
}

function startSession(mode, missedOnly) {
  reviewMode = missedOnly;
  sessionMode = mode;
  const source = missedOnly
    ? sessionResults.filter((result) => result.points < 2).map((result) => result.track)
    : shuffle(tracks).slice(0, mode === "exam" ? tracks.length : 10);
  activeSession = source;
  sessionResults = [];
  currentIndex = 0;
  document.querySelector("#session-label").textContent = missedOnly ? "MISTAKES REVIEW" : mode === "exam" ? "FULL EXAM" : "QUICK PRACTICE";
  setScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  currentTrack = activeSession[currentIndex];
  if (!currentTrack) {
    renderResults();
    return;
  }
  selectedTitle = "";
  answered = false;
  document.querySelector("#composer-field").classList.remove("is-correct", "is-incorrect");
  document.querySelector("#title-field").classList.remove("is-correct", "is-incorrect");
  composerSearch.value = "";
  titleSearch.value = "";
  filterOptions(composerSelect, "");
  filterOptions(titleSelect, "");
  composerSelect.selectedIndex = 0;
  titleSelect.selectedIndex = 0;
  composerSelect.disabled = false;
  titleSelect.disabled = false;
  composerSearch.disabled = false;
  titleSearch.disabled = false;
  feedbackBox.hidden = true;
  feedbackBox.className = "feedback-box";
  nextButton.hidden = true;
  submitButton.hidden = false;
  submitButton.disabled = true;
  document.querySelector("#question-number").textContent = String(currentIndex + 1).padStart(2, "0");
  document.querySelector("#question-total").textContent = String(activeSession.length).padStart(2, "0");
  document.querySelector("#score-value").textContent = String(sessionResults.reduce((total, result) => total + result.points, 0));
  document.querySelector("#quiz-progress").style.width = `${(currentIndex / activeSession.length) * 100}%`;
  document.querySelector("#mystery-overlay").classList.remove("revealed");
  document.querySelector("#listening-label").textContent = "MYSTERY TRACK";
  playerHint.textContent = "Audio is limited to the first three minutes.";
  document.querySelector("#duration-time").textContent = "03:00";
  document.querySelector("#restart-button").setAttribute("aria-label", `Restart from ${formatTime(currentTrack.startTime)}`);
  if (playerReady) cueCurrentTrack();
}

function formatTime(seconds) {
  const time = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`;
}

function submitAnswer() {
  if (answered || !composerSelect.value || !selectedTitle) return;
  answered = true;
  const composerCorrect = composerSelect.value === currentTrack.composer;
  const titleCorrect = selectedTitle === currentTrack.title;
  const points = Number(composerCorrect) + Number(titleCorrect);
  const result = {
    track: currentTrack,
    composerAnswer: composerSelect.value,
    titleAnswer: selectedTitle,
    composerCorrect,
    titleCorrect,
    points
  };
  sessionResults.push(result);
  document.querySelector("#composer-field").classList.add(composerCorrect ? "is-correct" : "is-incorrect");
  document.querySelector("#title-field").classList.add(titleCorrect ? "is-correct" : "is-incorrect");
  composerSelect.disabled = true;
  titleSelect.disabled = true;
  composerSearch.disabled = true;
  titleSearch.disabled = true;
  document.querySelector("#mystery-overlay").classList.add("revealed");
  document.querySelector("#listening-label").textContent = "ANSWER REVEALED";
  document.querySelector("#score-value").textContent = String(sessionResults.reduce((total, item) => total + item.points, 0));
  feedbackBox.classList.toggle("has-miss", points < 2);
  feedbackBox.innerHTML = `${points === 2 ? "Excellent — both answers are correct." : points === 1 ? "One part correct. Keep building your listening skills." : "Not quite. Use the correct answer to help you learn."}<br><strong>${escapeHTML(currentTrack.title)}</strong><br>${escapeHTML(currentTrack.composer)}`;
  feedbackBox.hidden = false;
  submitButton.hidden = true;
  nextButton.hidden = false;
  document.querySelector("#quiz-progress").style.width = `${((currentIndex + 1) / activeSession.length) * 100}%`;
}

function escapeHTML(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function renderResults() {
  setScreen("results");
  const totalPoints = sessionResults.reduce((total, result) => total + result.points, 0);
  const maxPoints = sessionResults.length * 2;
  const percent = maxPoints ? Math.round((totalPoints / maxPoints) * 100) : 0;
  const missed = sessionResults.filter((result) => result.points < 2).length;
  const correct = sessionResults.length - missed;
  document.querySelector("#final-score").textContent = String(totalPoints);
  document.querySelector("#score-out-of").textContent = `out of ${maxPoints} points`;
  document.querySelector("#final-percent").textContent = `${percent}%`;
  document.querySelector("#correct-count").textContent = String(correct);
  document.querySelector("#missed-count").textContent = String(missed);
  document.querySelector("#results-title").textContent = percent === 100 ? "A flawless performance." : percent >= 70 ? "Beautifully done." : "Every listen brings you closer.";
  document.querySelector("#results-message").textContent = `${sessionResults.length} track${sessionResults.length === 1 ? "" : "s"} completed · ${reviewMode ? "mistakes review" : sessionMode === "exam" ? "full exam" : "quick practice"}`;
  document.querySelector("#breakdown-count").textContent = `${sessionResults.length} track${sessionResults.length === 1 ? "" : "s"}`;
  document.querySelector("#review-mistakes").hidden = missed === 0;
  const body = document.querySelector("#results-body");
  body.replaceChildren();
  sessionResults.forEach((result, index) => {
    const row = document.createElement("tr");
    const status = result.points === 2 ? ["✓", "Correct", ""] : result.points === 1 ? ["◐", "Partial", "partial"] : ["×", "Review", "missed-badge"];
    row.innerHTML = `<td>${String(index + 1).padStart(2, "0")}</td>
      <td><span class="answer-pair ${result.composerCorrect ? "" : "wrong"}">Composer: <b>${escapeHTML(result.composerAnswer)}</b></span><span class="answer-pair ${result.titleCorrect ? "" : "wrong"}">Piece: <b>${escapeHTML(result.titleAnswer)}</b></span></td>
      <td><span class="answer-pair">Composer: <b>${escapeHTML(result.track.composer)}</b></span><span class="answer-pair">Piece: <b>${escapeHTML(result.track.title)}</b></span></td>
      <td><span class="result-badge ${status[2]}">${status[0]} ${status[1]} · ${result.points}/2</span></td>`;
    body.append(row);
  });
}

function togglePlayback() {
  if (!currentTrack) return;
  if (!playerReady) {
    pendingPlay = !pendingPlay;
    playerHint.textContent = "Preparing audio…";
    return;
  }
  const state = player.getPlayerState();
  if (state === YT.PlayerState.PLAYING) {
    player.pauseVideo();
    return;
  }
  const time = player.getCurrentTime() || 0;
  if (time < currentTrack.startTime || time >= currentTrack.startTime + 180 || state === YT.PlayerState.ENDED) {
    player.seekTo(currentTrack.startTime, true);
  }
  player.playVideo();
}

function seekTo(elapsedSeconds) {
  const boundedTime = Math.max(0, Math.min(180, Math.floor(elapsedSeconds)));
  if (playerReady && currentTrack) {
    player.seekTo(currentTrack.startTime + boundedTime, true);
    updatePlaybackUI(boundedTime);
  }
}

populateAnswerSelects();
composerSearch.addEventListener("input", () => filterOptions(composerSelect, composerSearch.value));
titleSearch.addEventListener("input", () => filterOptions(titleSelect, titleSearch.value));
composerSelect.addEventListener("change", () => {
  if (!answered) submitButton.disabled = !composerSelect.value || !selectedTitle;
});
titleSelect.addEventListener("change", () => {
  if (!answered) {
    selectedTitle = titleSelect.value;
    submitButton.disabled = !composerSelect.value || !selectedTitle;
  }
});
submitButton.addEventListener("click", submitAnswer);
nextButton.addEventListener("click", () => {
  currentIndex += 1;
  renderQuestion();
});
document.querySelector("#quick-start").addEventListener("click", () => startSession("quick", false));
document.querySelector("#exam-start").addEventListener("click", () => startSession("exam", false));
document.querySelector("#quit-quiz").addEventListener("click", () => {
  if (playerReady) player.pauseVideo();
  pendingPlay = false;
  setScreen("home");
});
document.querySelector("#play-button").addEventListener("click", togglePlayback);
document.querySelector("#restart-button").addEventListener("click", () => {
  if (!playerReady || !currentTrack) {
    pendingPlay = true;
    playerHint.textContent = "Preparing audio…";
    return;
  }
  player.seekTo(currentTrack.startTime, true);
  player.playVideo();
});
document.querySelector("#skip-button").addEventListener("click", () => {
  if (playerReady && currentTrack) {
    const elapsed = (player.getCurrentTime() || currentTrack.startTime) - currentTrack.startTime;
    seekTo(elapsed + 15);
  }
});
progressInput.addEventListener("input", () => seekTo(Number(progressInput.value)));
if ("ResizeObserver" in window) {
  new ResizeObserver(fitPlayerToStage).observe(videoStage);
} else {
  window.addEventListener("resize", fitPlayerToStage);
}
document.querySelector("#review-mistakes").addEventListener("click", () => startSession(sessionMode, true));
document.querySelector("#restart-quiz").addEventListener("click", () => setScreen("home"));
