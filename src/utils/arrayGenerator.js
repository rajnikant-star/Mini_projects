export function generateArray(size, type = 'random') {
  const arr = [];

  if (type === 'nearly-sorted') {
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(((i + 1) / size) * 90) + 5);
    }
    // Make a few small swaps so it's nearly sorted
    const swaps = Math.max(2, Math.floor(size * 0.1));
    for (let s = 0; s < swaps; s++) {
      const a = Math.floor(Math.random() * size);
      const b = Math.floor(Math.random() * size);
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  }

  if (type === 'reversed') {
    for (let i = 0; i < size; i++) {
      arr.push(Math.floor(((size - i) / size) * 90) + 5);
    }
    return arr;
  }

  // Default: random values between 5 and 95
  for (let i = 0; i < size; i++) {
    arr.push(Math.floor(Math.random() * 91) + 5);
  }
  return arr;
}