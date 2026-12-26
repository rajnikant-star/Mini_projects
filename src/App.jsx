import { useEffect, useMemo, useState } from 'react';
import ControlsBar from './components/ControlsBar';
import { generateArray } from './utils/arrayGenerator';
import { getBubbleSortFrames } from './algorithms/sorting/bubbleSort';
import { getQuickSortFrames } from './algorithms/sorting/quickSort';
import { getMergeSortFrames } from './algorithms/sorting/mergeSort';
import './App.css';

export default function App() {
  const [algorithm, setAlgorithm] = useState('bubble');
  const [arrayType, setArrayType] = useState('random');
  const [size, setSize] = useState(25);
  const [speed, setSpeed] = useState(60);
  const [array, setArray] = useState(() => generateArray(25, 'random'));
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const frames = useMemo(() => {
    if (algorithm === 'bubble') return getBubbleSortFrames(array);
    if (algorithm === 'quick') return getQuickSortFrames(array);
    if (algorithm === 'merge') return getMergeSortFrames(array);
    return [];
  }, [algorithm, array]);

  const currentFrame = frames[frameIndex] ?? {
    array,
    comparing: [],
    swapping: [],
    sorted: [],
    comparisons: 0,
    swaps: 0,
  };

  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;

    if (frameIndex >= frames.length - 1) {
      const doneTimer = setTimeout(() => setIsPlaying(false), 0);
      return () => clearTimeout(doneTimer);
    }

    const id = setTimeout(() => {
      setFrameIndex((prev) => {
        const next = Math.min(prev + 1, frames.length - 1);
        if (next >= frames.length - 1) {
          setTimeout(() => setIsPlaying(false), 0);
        }
        return next;
      });
    }, speed);

    return () => clearTimeout(id);
  }, [isPlaying, frameIndex, frames.length, speed]);

  const handleGenerate = (nextSize = size, nextType = arrayType) => {
    setIsPlaying(false);
    setFrameIndex(0);
    setArray(generateArray(nextSize, nextType));
  };

  const handleTogglePlay = () => {
    if (frames.length === 0) return;
    if (frameIndex >= frames.length - 1) {
      setFrameIndex(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setFrameIndex(0);
  };

  const comparingSet = new Set(currentFrame.comparing);
  const swappingSet = new Set(currentFrame.swapping);
  const sortedSet = new Set(currentFrame.sorted);

  return (
    <div className="app">
      <header className="app-header">
        <h1>DSA Visualizer</h1>
        <p>
          Comparisons: {currentFrame.comparisons} · Swaps: {currentFrame.swaps}
        </p>
      </header>

      <ControlsBar
        algorithm={algorithm}
        onAlgorithmChange={(nextAlgo) => {
          setIsPlaying(false);
          setFrameIndex(0);
          setAlgorithm(nextAlgo);
        }}
        arrayType={arrayType}
        onArrayTypeChange={(nextType) => {
          setArrayType(nextType);
          handleGenerate(size, nextType);
        }}
        size={size}
        onSizeChange={(nextSize) => {
          setSize(nextSize);
          handleGenerate(nextSize, arrayType);
        }}
        speed={speed}
        onSpeedChange={setSpeed}
        onGenerate={() => handleGenerate(size, arrayType)}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        onReset={handleReset}
      />

      <main className="canvas">
        <div className="bars-container">
          {currentFrame.array.map((value, idx) => {
            let background = '#38bdf8';
            if (swappingSet.has(idx)) background = '#f87171';
            else if (comparingSet.has(idx)) background = '#facc15';
            else if (sortedSet.has(idx)) background = '#4ade80';

            return (
              <div
                key={idx}
                className="bar"
                style={{ height: `${value}%`, background }}
                title={value}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}