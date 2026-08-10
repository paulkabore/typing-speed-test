//shuffle array
export const shuffle = (arr) => {
  const len = arr.length;

  for (let i = 0; i < len; ++i) {
    const randomIndex = Math.floor(Math.random() * (len - i) + i) % len;

    const tmp = arr[i];
    arr[i] = arr[randomIndex];
    arr[randomIndex] = tmp;
  }
  return arr;
};

//wrap each character with a span tag
export const wrap = (str) =>
  str
    .split("")
    .map(
      (character, index) =>
        `<span id='${index}' data-state='none'>${character}</span>`,
    )
    .join("");
