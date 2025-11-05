import PictureInPictureAltIcon from '@mui/icons-material/PictureInPictureAlt';
import ClosedCaptionOffIcon from '@mui/icons-material/ClosedCaptionOff';
import ClosedCaptionIcon from '@mui/icons-material/ClosedCaption';
import { CircularProgress, Slide, Slider } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Forward10Icon from '@mui/icons-material/Forward10';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import { BASEURL, headers } from '../../../utils/helper';
import { forwardRef, useRef, useState } from 'react';
import { Button, Row, Stack } from 'react-bootstrap';
import Replay10 from '@mui/icons-material/Replay10';
import PauseIcon from '@mui/icons-material/Pause';
import { useParams } from 'react-router-dom';
import Dialog from '@mui/material/Dialog';
import axios from 'axios';
import './style.css';

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

function VideoPlayer({ videoSrc, open, onClose }) {
  const playerRef = useRef()
  const { id } = useParams()
  const [playing, setPlaying] = useState(true)
  const [playerState, setPlayerState] = useState({
    muted: false,
    volume: 1,
    subTitle: true,
    visibility: false,
    playbackRate: 1,
    slideDuration: 0,
    currentDuration: 0,
    totalDuration: 0,
  })


  function handlePlayPause() {
    const ele = playerRef.current
    if (ele.paused) {
      ele.play()
      setPlaying(true)
    } else {
      ele.pause()
      setPlaying(false)
    }
  }

  function handleRewind() {
    const ele = playerRef.current
    ele.currentTime -= 10
  }

  function handleForward() {
    const ele = playerRef.current
    ele.currentTime += 10
  }

  function toggleMute() {
    setPlayerState({ ...playerState, muted: !playerState.muted })
    const ele = playerRef.current
    ele.muted = !ele.muted
  }

  const leadingZeroFormatter = new Intl.NumberFormat(undefined, {
    minimumIntegerDigits: 2,
  })
  function formatDuration(time) {
    const seconds = Math.floor(time % 60)
    const minutes = Math.floor(time / 60) % 60
    const hours = Math.floor(time / 3600)
    if (hours === 0) {
      return `${leadingZeroFormatter.format(minutes)}:${leadingZeroFormatter.format(seconds)}`
    } else {
      return `${leadingZeroFormatter.format(hours)}:${leadingZeroFormatter.format(minutes)}:${leadingZeroFormatter.format(seconds)}`
    }
  }

  function handleDuration(value) {
    const ele = playerRef.current
    ele.currentTime = (value / 100) * (ele.duration)
    setPlayerState({ ...playerState, slideDuration: value })
  }

  function handleVolume(value) {
    console.log(value)
    const ele = playerRef.current
    ele.volume = value
    ele.muted = value === 0
    value === 0 && setPlayerState({ ...playerState, muted: true })
    value > 0 && setPlayerState({ ...playerState, muted: false, volume: value })
  }

  function handleSubtitle() {
    setPlayerState({ ...playerState, subTitle: !playerState.subTitle })
  }

  function handlePlaybackSpeed(e) {
    const ele = playerRef.current
    ele.playbackRate = Number(e.target.innerHTML)
    setPlayerState({ ...playerState, playbackRate: ele.playbackRate })
    const spans = e.target.parentElement.children
    for (let x = 0; x < spans.length; x++) {
      spans[x].classList.remove("active-speed")
    }
    e.target.classList.add("active-speed")
  }

  function handlePicInPicMode() {
    const ele = playerRef.current
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture();
    } else if (document.pictureInPictureEnabled) {
      ele.requestPictureInPicture();
    }
  }

  function handleFullScreenMode() {
    const ele = document.getElementById("VideoPopup")
    if (ele.requestFullscreen) {
      ele.requestFullscreen();
    } else if (ele.webkitRequestFullscreen) {
      ele.webkitRequestFullscreen();
    } else if (ele.msRequestFullscreen) {
      ele.msRequestFullscreen();
    }

    if (document.fullscreenElement !== null) {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      }
    }
  }

  function handleLoadedData() {
    const ele = playerRef.current
    setPlaying(true)
    setPlayerState({
      ...playerState,
      totalDuration: ele.duration
    })
  }

  function handleOnTimeUpdate() {
    const ele = playerRef.current
    setPlayerState({
      ...playerState,
      slideDuration: ((ele.currentTime / playerState.totalDuration) * 100),
    })
  }

  function handleOnEnd() {
    updateDuration()
    setPlaying(false)
  }

  const updateDuration = () => {
    const formData = {
      video: id,
      currentduration: playerRef.current.currentTime
    }
    axios.post(`${BASEURL}/user/video/duration/add`, formData, {
      headers: headers()
    }).then((res) => {
    }).catch((err) => {
      console.log(err);
    })
  }

  return (
    <div>
      <Dialog
        id="VideoPopup"
        fullScreen
        maxWidth={"xl"}
        open={open}
        onClose={onClose}
        TransitionComponent={Transition}
      >
        <Button type="button" className='position-absolute top-0 start-0 z-3 mt-2 ps-0 btn-thm-1 back-btn d-flex align-items-center btn btn-primary text-white' onClick={onClose}><ArrowBackIosIcon /> Back</Button>
        {(videoSrc === "" || videoSrc === null) ?
          <div className="player-skell">
            <CircularProgress style={{ color: "white" }} />
          </div> :
          <video
            className="w-full h-full object-contain"
            ref={playerRef}
            src={videoSrc}
            onClick={handlePlayPause}
            onDoubleClick={handleFullScreenMode}
            height="100%"
            autoPlay
            onEnded={handleOnEnd}
            onLoadedData={handleLoadedData}
            onTimeUpdate={handleOnTimeUpdate}
          ></video>
        }
        <div className="controlls">
          <Row className="flex-column justify-content-between g-0">
            <div className="prog-bar">
              <Slider
                className="overflow-hidden"
                value={playerState.slideDuration}
                size="small"
                min={0}
                step={1}
                max={100}
                onChange={(_, value) => { handleDuration(value) }}
              />
            </div>
            <div className="cntrls p-1">
              <Stack direction="horizontal" className="justify-content-between">
                <div className="l-side">
                  <Stack direction="horizontal" gap={3}>
                    <Button onClick={handlePlayPause}>
                      {playing ?
                        <PauseIcon /> :
                        <PlayArrowIcon />
                      }
                    </Button>
                    <Button onClick={handleRewind}>
                      <Replay10 />
                    </Button>
                    <Button onClick={handleForward}>
                      <Forward10Icon />
                    </Button>
                    <div className="volume-wrap">
                      <Button onClick={toggleMute}>
                        {playerState.muted ?
                          <VolumeOffIcon /> :
                          <VolumeUpIcon />
                        }
                      </Button>
                      <div>
                        <Slider
                          value={playerState.volume}
                          size="small"
                          min={0}
                          step={0.05}
                          max={1}
                          onChange={(_, value) => { handleVolume(value) }}
                        />
                      </div>
                    </div>
                    <span className="text-white">
                      {formatDuration(playerRef?.current?.currentTime ?? 0)}/
                      {formatDuration(playerRef?.current?.duration ?? 0)}
                    </span>
                  </Stack>
                </div>
                <div>
                  <Stack direction="horizontal" gap={3}>
                    <Button onClick={handleSubtitle}>
                      {playerState.subTitle ?
                        <ClosedCaptionOffIcon /> :
                        <ClosedCaptionIcon />
                      }
                    </Button>
                    <div className="speed-wrap">
                      <div className="playback-speeds">
                        <span onClick={handlePlaybackSpeed}>2</span>
                        <span onClick={handlePlaybackSpeed}>1.75</span>
                        <span onClick={handlePlaybackSpeed}>1.5</span>
                        <span onClick={handlePlaybackSpeed}>1.25</span>
                        <span className="active-speed" onClick={handlePlaybackSpeed}>1</span>
                        <span onClick={handlePlaybackSpeed}>0.75</span>
                        <span onClick={handlePlaybackSpeed}>0.5</span>
                      </div>
                      <Button className="speed-btn">
                        {`${playerState.playbackRate} x`}
                      </Button>
                    </div>
                    <Button onClick={handlePicInPicMode}>
                      <PictureInPictureAltIcon />
                    </Button>
                    <Button onClick={handleFullScreenMode}>
                      <FullscreenIcon />
                    </Button>
                  </Stack>
                </div>
              </Stack>
            </div>
          </Row>
        </div>
      </Dialog>
    </div>
  );
}

export default VideoPlayer;