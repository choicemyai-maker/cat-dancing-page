import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, duration }) {
  const style = { '--dance-duration': `${duration}s` };

  return (
    <div className={`cat-wrapper ${isPlaying ? 'dancing' : 'idle'}`} style={style}>
      <div className="cat-shadow" />
      <img
        src={catSvg}
        alt="춤추는 고양이"
        className="cat-image"
        draggable={false}
      />
      {isPlaying && (
        <div className="music-notes" aria-hidden="true">
          <span className="note n1">♪</span>
          <span className="note n2">♫</span>
          <span className="note n3">♩</span>
          <span className="note n4">♬</span>
        </div>
      )}
    </div>
  );
}
