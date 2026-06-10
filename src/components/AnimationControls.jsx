import { SPEEDS } from '../hooks/useAnimation';

export default function AnimationControls({ isPlaying, onToggle, speedIndex, onSpeedChange }) {
  return (
    <div className="controls">
      <button
        className={`control-btn ${isPlaying ? 'playing' : 'paused'}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="speed-group" role="group" aria-label="속도 조절">
        {SPEEDS.map((s, i) => (
          <button
            key={s.value}
            className={`speed-btn ${i === speedIndex ? 'active' : ''}`}
            onClick={() => onSpeedChange(i)}
            aria-pressed={i === speedIndex}
          >
            {s.label}
          </button>
        ))}
      </div>

      <p className="status-text">
        {isPlaying ? '🎵 신나게 춤추는 중!' : '😴 쉬는 중...'}
      </p>
    </div>
  );
}
