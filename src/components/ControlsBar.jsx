export default function ControlsBar({
  algorithm,
  onAlgorithmChange,
  arrayType,
  onArrayTypeChange,
  size,
  onSizeChange,
  speed,
  onSpeedChange,
  onGenerate,
  isPlaying,
  onTogglePlay,
  onReset,
}) {
  return (
    <div className="controls-bar">
      <div className="control-group">
        <label htmlFor="algo-select">Algorithm</label>
        <select
          id="algo-select"
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={isPlaying}
        >
          <option value="bubble">Bubble Sort</option>
          <option value="merge">Merge Sort</option>
          <option value="quick">Quick Sort</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="type-select">Input</label>
        <select
          id="type-select"
          value={arrayType}
          onChange={(e) => onArrayTypeChange(e.target.value)}
          disabled={isPlaying}
        >
          <option value="random">Random</option>
          <option value="nearly-sorted">Nearly Sorted</option>
          <option value="reversed">Reversed</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="size-slider">Size: {size}</label>
        <input
          id="size-slider"
          type="range"
          min="10"
          max="60"
          value={size}
          onChange={(e) => onSizeChange(Number(e.target.value))}
          disabled={isPlaying}
        />
      </div>

      <div className="control-group">
        <label htmlFor="speed-slider">Speed: {speed}ms</label>
        <input
          id="speed-slider"
          type="range"
          min="10"
          max="300"
          step="10"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
      </div>

      <div className="control-actions">
        <button onClick={onGenerate} disabled={isPlaying}>
          New Array
        </button>
        <button className="primary" onClick={onTogglePlay}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={onReset}>Reset</button>
      </div>
    </div>
  );
}