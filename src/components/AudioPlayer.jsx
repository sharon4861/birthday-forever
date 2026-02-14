import React, { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const AudioPlayer = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      if (isMuted) {
        audioRef.current.play().catch(err => console.log('Audio play prevented:', err));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="audio-player">
      {/* Placeholder audio - replace src with your audio file path */}
      <audio ref={audioRef} loop muted>
        <source src="/audio/romantic-music.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      <button
        onClick={toggleMute}
        className="audio-toggle"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
      
      {/* Instructions for user */}
      <div className="audio-instructions" style={{ display: 'none' }}>
        To add your own music:
        1. Place your audio file in /app/frontend/public/audio/romantic-music.mp3
        2. The music will auto-play when user clicks the unmute button
      </div>
    </div>
  );
};

export default AudioPlayer;
