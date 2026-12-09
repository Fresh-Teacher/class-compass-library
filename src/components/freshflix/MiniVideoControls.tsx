import { PlayButton, MuteButton, useMediaState } from '@vidstack/react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/** Only the essentials fit a compact window; the full settings menu stays on its page. */
export function MiniVideoControls() {
  const paused = useMediaState('paused');
  const muted = useMediaState('muted');
  return <div className="mini-video-controls">
    <PlayButton className="mini-video-control" aria-label={paused ? 'Play' : 'Pause'} title={paused ? 'Play' : 'Pause'}>{paused ? <Play /> : <Pause />}</PlayButton>
    <MuteButton className="mini-video-control" aria-label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX /> : <Volume2 />}</MuteButton>
  </div>;
}