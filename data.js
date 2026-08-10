import data from "./data.json" with { type: "json" };
import { shuffle } from "./utils.js";

export const getText = (difficultyLevel) => {
  if (!["easy", "medium", "hard"].includes(difficultyLevel)) return "";

  const phrases = data[difficultyLevel].slice(0, 3).map((token) => token.text);

  return shuffle(phrases).join();
};

export const specialKeys = [
  "Control",
  "Shift",
  "CapsLock",
  "Tab",
  "Alt",
  "Enter",
  "Backspace",
  "Process",
  "Escape",
  "Delete",
  "Home",
  "End",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "PageUp",
  "PageDown",
  "F1",
  "F12",
];
