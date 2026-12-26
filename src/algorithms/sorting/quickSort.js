export function getQuickSortFrames(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sorted = new Set();
  let comparisons = 0;
  let swaps = 0;

  const pushFrame = (comparing = [], swapping = [], pivot = null) => {
    frames.push({
      array: [...arr],
      comparing,
      swapping,
      pivot,
      sorted: [...sorted],
      comparisons,
      swaps,
    });
  };

  pushFrame();

  function partition(low, high) {
    const pivotVal = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisons += 1;
      pushFrame([j, high], [], high);

      if (arr[j] < pivotVal) {
        i += 1;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps += 1;
          pushFrame([], [i, j], high);
        }
      }
    }

    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swaps += 1;
      pushFrame([], [i + 1, high], i + 1);
    }

    sorted.add(i + 1);
    pushFrame([], [], null);
    return i + 1;
  }

  function quickSort(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    } else if (low === high) {
      sorted.add(low);
    }
  }

  quickSort(0, arr.length - 1);

  for (let k = 0; k < arr.length; k++) sorted.add(k);
  pushFrame();

  return frames;
}