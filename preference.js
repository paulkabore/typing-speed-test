export const getLevel = () => {
  const level = localStorage.getItem("level");
  return level === null ? "easy" : level;
};

export const getMode = () => {
  const mode = localStorage.getItem("mode");
  return mode === null ? "timed" : mode;
};

export const getHighScore = () => {
  const highscore = localStorage.getItem("highscore");
  return highscore === null ? 0 : parseInt(highscore);
};
export const getIsFirstTest = () =>
  localStorage.getItem("isFirstTest") === false ? true : false;

export const setLevel = (level) => {
  localStorage.setItem("level", level);
};

export const setMode = (mode) => {
  localStorage.setItem("mode", mode);
};

export const setHighScore = (score) => {
  localStorage.setItem("highscore", score);
};

export const disableFirstTest = () => {
  localStorage.setItem("isFirstTest", false);
};
