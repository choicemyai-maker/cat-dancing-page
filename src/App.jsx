import './styles/global.css';
import './App.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, toggle, speedIndex, setSpeed, speed } = useAnimation(true);

  return (
    <main className="app">
      <h1 className="title">
        <span className="title-emoji">🐱</span> 고양이 댄스
      </h1>
      <p className="subtitle">클릭해서 춤을 멈추거나 시작해봐요!</p>

      <div
        className="stage"
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && toggle()}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <DancingCat isPlaying={isPlaying} duration={speed.duration} />
      </div>

      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        speedIndex={speedIndex}
        onSpeedChange={setSpeed}
      />
    </main>
  );
}
