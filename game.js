import { getText, specialKeys } from "./data.js";
import { wrap } from "./utils.js";
import {
  setLevel,
  getLevel,
  getMode,
  setMode,
  getHighScore,
  setHighScore,
  getIsFirstTest,
  disableFirstTest,
} from "./preference.js";

const playground = document.getElementById("playground");
const gamePage = document.getElementById("game-page");

const timeOutput = document.getElementById("time");
const resultsPage = document.getElementById("results-page");

const resultsPageIcon = document.getElementById("results-page-icon");
const resultsPageHeading = document.getElementById("results-page-heading");
const resultsPageMessage = document.getElementById("results-page-message");

const patternConfetti = document.getElementById("pattern-confetti");
const patternTopStar = document.getElementById("pattern-top-star");
const patternBottomStar = document.getElementById("pattern-bottom-star");

const wpmOutputNodes = document.querySelectorAll(".wpm-output");
const accuracyOutputNodes = document.querySelectorAll(".accuracy-output");
const highscoreOutputNodes = document.querySelectorAll(".highscore-output");
const charactersOutputNodes = document.querySelectorAll(".characters-output");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

const overlay = document.getElementById("overlay");

const levelRadioInputs = document.querySelectorAll("input[name='level']");
const modeRadioInputs = document.querySelectorAll("input[name='mode']");

const init = () => ({
  level: getLevel(),
  mode: getMode(),
  status: "stopped",
  isFirstTest: getIsFirstTest(),
  highscore: getHighScore(),
  cursor: 0,
  correctLetters: 0,
  accuracy: 0,
  wpm: 0,
  secondsLeft: 59,

  text: "",
  tokens: "",
});

const game = init();

// console.log(game);

highscoreOutputNodes.innerText = game.highscore + "wpm";

for (let i = levelRadioInputs.length - 1; i >= 0; i--) {
  const node = levelRadioInputs[i];
  if (node.value === game.level) node.toggleAttribute("checked");
  node.addEventListener("click", (e) => {
    if (game.status === "running") {
      e.preventDefault();
      return;
    }
    setLevel(e.target.value);
    render();
  });
}

for (let i = modeRadioInputs.length - 1; i >= 0; i--) {
  const node = modeRadioInputs[i];
  if (node.value === game.mode) node.toggleAttribute("checked");
  node.addEventListener("click", (e) => {
    if (game.status === "running") {
      e.preventDefault();
      return;
    }
    setMode(e.target.value);
    render();
  });
}

const render = () => {
  game.text = getText(game.level);
  game.tokens = wrap(game.text);

  playground.innerHTML = game.tokens;
};

render();

const start = () => {
  game.status = "running";
  game.correctLetters = 0;
  game.secondsLeft = 59;
  game.cursor = 0;
  game.wpm = 0;

  playground.setAttribute("contenteditable", true);
  playground.focus();

  playground.innerHTML = game.tokens;

  timeOutput.innerText = `0 : ${game.secondsLeft.toString().padStart(2, 0)}`;
  const id = setInterval(() => {
    timeOutput.innerText = `0 : ${(--game.secondsLeft).toString().padStart(2, 0)}`;
  }, 1_000);

  //game end stuffs
  setTimeout(() => {
    timeOutput.innerText = "0 : 00";
    clearInterval(id);
    game.status = "stopped";

    playground.removeAttribute("contentEditable");
    playground.removeEventListener("keydown", keydownHandler);

    game.accuracy =
      game.cursor !== 0
        ? Math.floor((game.correctLetters / game.cursor) * 100)
        : 0;

    game.wpm = Math.floor(game.text.slice(0, game.cursor).length / 5);

    let gotNewHighScore = false;
    if (game.wpm > game.highscore) {
      setHighScore(game.wpm);
      game.highscore = game.wpm;
      gotNewHighScore = true;
    }

    gamePage.classList.toggle("hidden");
    resultsPage.classList.toggle("hidden");
    hydrateOutputNodes(gotNewHighScore);
  }, 60 * 1_000);
};

const hydrateOutputNodes = (gotNewHighScore) => {
  wpmOutputNodes.forEach((node) => {
    node.innerText = game.wpm;
  });

  highscoreOutputNodes.forEach((node) => {
    node.innerText = game.highscore + "wpm";
  });

  accuracyOutputNodes.forEach((node) => {
    if (game.accuracy < 98) node.dataset.accuracy = "low";
    else node.dataset.accuracy = "high";
    node.innerText = game.accuracy + "%";
  });

  charactersOutputNodes.forEach((node) => {
    if (game.accuracy < 98) node.dataset.accuracy = "low";
    node.innerHTML = `<output data-accuracy="high">${game.correctLetters}</output>/<output data-accuracy="low">${game.cursor - game.correctLetters}</output>`;
  });

  const completeIcon = `<svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon-complete"
              width="64"
              height="64"
              fill="none"
              viewBox="0 0 64 64"
            >
              <g clip-path="url(#complete-icon)">
                <path
                  fill="#121212"
                  d="M0 32C0 14.327 14.327 0 32 0s32 14.327 32 32-14.327 32-32 32S0 49.673 0 32"
                />
                <path
                  fill="#4dd67b"
                  fill-rule="evenodd"
                  d="M45.45 26.01 29.895 41.567a2.51 2.51 0 0 1-1.785.741c-.65 0-1.294-.245-1.79-.74l-7.777-7.778a2.527 2.527 0 0 1 3.57-3.574l5.997 5.992 13.766-13.77a2.527 2.527 0 1 1 3.574 3.574M32 0C14.356 0 0 14.356 0 32c0 17.647 14.356 32 32 32s32-14.353 32-32C64 14.356 49.644 0 32 0"
                  clip-rule="evenodd"
                />
              </g>
              <defs>
                <clipPath id="complete-icon">
                  <path
                    fill="#fff"
                    d="M0 32C0 14.327 14.327 0 32 0s32 14.327 32 32-14.327 32-32 32S0 49.673 0 32"
                  />
                </clipPath>
              </defs>
            </svg>`;

  const newHighScoreIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 80 80"><path stroke="#f4dc73" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M29.579 58.003c2.938 2.744 11.607-1.77 19.365-10.08 7.755-8.309 11.663-17.267 8.725-20.01s-11.611 1.77-19.366 10.08c-7.758 8.309-11.663 17.267-8.724 20.01" clip-rule="evenodd"/><path stroke="#f4dc73" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M10.696 22.917h.078m8.927 34.19h.078M58.176 28.568l11.712 36.778c.545 1.719-1.019 3.367-2.767 2.91l-36.444-9.591"/><path stroke="#f4dc73" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M51.21 64.064c2.414-1.739 4.924-3.99 7.337-6.561 2.54-2.738 4.664-5.537 6.273-8.141M21.49 46.937S15.32 46.46 10 52.207"/><path stroke="#f4dc73" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M31.908 19.9a3.952 3.952 0 1 1-7.904.004 3.952 3.952 0 0 1 7.904-.003" clip-rule="evenodd"/><path stroke="#f4dc73" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M42.438 42.269s-10.82-11.163-27.392-6.444M46.17 11.667s-6.266 8.578.674 18.892"/></svg>`;

  if (game.isFirstTest) {
    resultsPageIcon.innerHTML = completeIcon;
    resultsPageHeading.innerText = "Baseline Established!";
    resultsPageMessage.innerText =
      "You’ve set the bar. Now the real challenge begins—time to beat it.";

    disableFirstTest();

    patternTopStar.dataset.variant = "pattern-top-star";
    patternBottomStar.dataset.variant = "pattern-bottom-star";

    restartButton.children[0].innerText = "Beat this score";
  } else if (gotNewHighScore) {
    resultsPageIcon.innerHTML = newHighScoreIcon;

    resultsPageHeading.innerText = "High Score Smashed!";
    resultsPageMessage.innerText =
      "You’re getting faster. That was incredible typing.";

    restartButton.children[0].innerText = "Beat this score";

    patternConfetti.dataset.variant = "confetti";
    patternTopStar.dataset.variant = "";
    patternBottomStar.dataset.variant = "";
  } else {
    resultsPageIcon.innerHTML = completeIcon;

    resultsPageHeading.innerText = "Test Complete";
    resultsPageMessage.innerText =
      "Solid run. Keep pushing to beat your high score.";

    restartButton.children[0].innerText = "Go Again";

    patternConfetti.dataset.variant = "";
    patternTopStar.dataset.variant = "pattern-top-star";
    patternBottomStar.dataset.variant = "pattern-bottom-star";
  }
};

startButton.addEventListener("click", () => {
  overlay.classList.toggle("hidden");
  playground.addEventListener("keydown", keydownHandler);
  playground.setAttribute("contenteditable", "true");
  start();
});

restartButton.addEventListener("click", () => {
  resultsPage.classList.toggle("hidden");
  gamePage.classList.toggle("hidden");
  playground.addEventListener("keydown", keydownHandler);
  playground.setAttribute("contenteditable", "true");
  start();
});

const keydownHandler = (e) => {
  e.preventDefault();
  e.stopPropagation();

  if (specialKeys.includes(e.key)) return;

  if (game.text[game.cursor] == e.key) {
    document.getElementById(`${game.cursor}`).dataset.state = "success";
    ++game.correctLetters;
  } else document.getElementById(`${game.cursor}`).dataset.state = "error";
  ++game.cursor;
};

playground.addEventListener("keydown", keydownHandler);
