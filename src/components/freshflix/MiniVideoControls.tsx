import { MuteButton, PIPButton, PlayButton, useMediaState } from '@vidstack/react';
import { Pause, PictureInPicture, PictureInPicture2, Play, Volume2, VolumeX } from 'lucide-react';

/** Only the essentials fit a compact window; the full settings menu stays on its page. */
export function MiniVideoControls() {
  const paused = useMediaState('paused');
  const muted = useMediaState('muted');
  const canPictureInPicture = useMediaState('canPictureInPicture');
  const pictureInPicture = useMediaState('pictureInPicture');
  const pipLabel = pictureInPicture ? 'Exit Picture in Picture' : 'Picture in Picture';
  return <div className="mini-video-controls">
    <PlayButton className="mini-video-control" aria-label={paused ? 'Play' : 'Pause'} title={paused ? 'Play' : 'Pause'}>{paused ? <Play /> : <Pause />}</PlayButton>
    {canPictureInPicture && <PIPButton className="mini-video-control" aria-label={pipLabel} title={pipLabel}>
      {pictureInPicture ? <PictureInPicture2 /> : <PictureInPicture />}
    </PIPButton>}
    <MuteButton className="mini-video-control" aria-label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX /> : <Volume2 />}</MuteButton>
  </div>;
}