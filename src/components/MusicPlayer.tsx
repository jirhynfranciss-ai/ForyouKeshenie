import { useState, useRef, useEffect } from 'react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log('Audio play failed:', err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="backdrop-blur-md bg-white/30 border border-white/20 rounded-full p-4 shadow-2xl">
        <button
          onClick={togglePlay}
          className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
          title={isPlaying ? 'Pause Music' : 'Play Music'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        
        {isPlaying && (
          <div className="mt-2 w-12">
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1 bg-pink-200 rounded-lg appearance-none cursor-pointer"
              title="Volume"
            />
          </div>
        )}
      </div>

      {/* Note: Using a royalty-free ambient music URL */}
      <audio ref={audioRef} loop>
        <source src="https://assets.mixkit.co/music/preview/mixkit-love-is-in-the-air-817.mp3" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default MusicPlayer;
