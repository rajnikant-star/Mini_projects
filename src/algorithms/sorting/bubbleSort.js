export function getBubbleSortFrames(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sorted = new Set();
  let comparisons = 0;
  let swaps = 0;

  const pushFrame = (comparing = [], swapping = []) => {
    frames.push({
      array: [...arr],
      comparing,
      swapping,
      sorted: [...sorted],
      comparisons,
      swaps,
    });
  };

  pushFrame();

  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons += 1;
      pushFrame([j, j + 1], []);

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps += 1;
        swapped = true;
        pushFrame([], [j, j + 1]);
      }
    }
    sorted.add(n - 1 - i);
    if (!swapped) {
      for (let k = 0; k <= n - i - 1; k++) sorted.add(k);
      break;
    }
  }

  for (let k = 0; k < n; k++) sorted.add(k);
  pushFrame();
  return frames;
}