# Audio Setup Instructions

To add your romantic background music to the landing page:

1. Place your audio file in this directory with the name: `romantic-music.mp3`
   
   Supported formats:
   - MP3 (recommended)
   - WAV
   - OGG

2. If using a different format, update the source in `/app/frontend/src/components/AudioPlayer.jsx`:
   ```jsx
   <source src="/audio/romantic-music.mp3" type="audio/mpeg" />
   ```

3. The music will:
   - Start muted by default
   - Play when user clicks the unmute button (bottom-right corner)
   - Loop continuously
   - Have smooth fade effects

Recommended: Use a soft instrumental romantic track for the best experience.
