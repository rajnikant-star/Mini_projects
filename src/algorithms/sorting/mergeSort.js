export function getMergeSortFrames(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sorted = new Set();
  let comparisons = 0;
  let swaps = 0; // Counts element writes/placements during merge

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

  function merge(left, mid, right) {
    const leftSlice = arr.slice(left, mid + 1);
    const rightSlice = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftSlice.length && j < rightSlice.length) {
      const leftIdx = left + i;
      const rightIdx = mid + 1 + j;

      comparisons += 1;
      pushFrame([leftIdx, rightIdx], []);

      if (leftSlice[i] <= rightSlice[j]) {
        arr[k] = leftSlice[i];
        i += 1;
      } else {
        arr[k] = rightSlice[j];
        j += 1;
      }

      swaps += 1;
      pushFrame([], [k]);
      k += 1;
    }

    while (i < leftSlice.length) {
      arr[k] = leftSlice[i];
      swaps += 1;
      pushFrame([], [k]);
      i += 1;
      k += 1;
    }

    while (j < rightSlice.length) {
      arr[k] = rightSlice[j];
      swaps += 1;
      pushFrame([], [k]);
      j += 1;
      k += 1;
    }

    // Mark indices as sorted once the full array merge completes
    if (left === 0 && right === arr.length - 1) {
      for (let idx = left; idx <= right; idx++) {
        sorted.add(idx);
      }
    }
  }

  function mergeSort(left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    mergeSort(left, mid);
    mergeSort(mid + 1, right);
    merge(left, mid, right);
  }

  if (arr.length > 0) {
    mergeSort(0, arr.length - 1);
  }

  for (let idx = 0; idx < arr.length; idx++) {
    sorted.add(idx);
  }
  pushFrame();

  return frames;
}