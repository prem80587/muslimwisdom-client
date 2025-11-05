import PictureInPictureAltIcon from '@mui/icons-material/PictureInPictureAlt';
import ClosedCaptionOffIcon from '@mui/icons-material/ClosedCaptionOff';
import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { GET_SINGLE_VIDEO_REQ } from '../../../redux/saga/sagaConst';
import VisibilityIconOff from '@mui/icons-material/VisibilityOff';
import ClosedCaptionIcon from '@mui/icons-material/ClosedCaption';
import PlayerOverlay, { handleVisiblity } from './PlayerOverlay';
import { Fragment, useEffect, useRef, useState } from 'react';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import Forward10Icon from '@mui/icons-material/Forward10';
import { CircularProgress, Slider } from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import { Button, Row, Stack } from 'react-bootstrap';
import Replay10 from '@mui/icons-material/Replay10';
import PauseIcon from '@mui/icons-material/Pause';
import { useParams } from 'react-router-dom';
import Toaster from '../../common/Toaster';
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify';
import axios from 'axios';
import './style.css';

function VideoPopup() {
  const disRef = useRef()
  const playerRef = useRef()
  const dispatch = useDispatch()
  const { type, id } = useParams()
  const [data, setData] = useState({})
  const [critique, setCritique] = useState(null)
  const [loading, setLoading] = useState(true)
  const [video, setVideo] = useState(null)
  const [status, setStatus] = useState(null)
  const [render, setRender] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [playerState, setPlayerState] = useState({
    play: true,
    muted: false,
    volume: 1,
    subTitle: true,
    visibility: false,
    playbackRate: 1,
    slideDuration: 0,
    currentDuration: 0,
    totalDuration: 0,
  })

  const handleDisplayNone = () => {
    const element = disRef.current
    element.style.display = "none"
  }
  const handleDisplayBlock = () => {
    const element = disRef.current
    element.style.display = "block"
  }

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
    if (data?.currentduration !== ele?.duration) {
      if (data?.currentduration) {
        ele.currentTime = data?.currentduration
      }
    } else {
      ele.currentTime = 0
    }
    if (!ele.paused) {
      setPlaying(true)
      setLoading(false)
    } else {
      setPlaying(false)
      setLoading(false)
    }
    setPlayerState({
      ...playerState,
      totalDuration: ele.duration,
    })
    setLoading(false)
  }

  function handleOnTimeUpdate() {
    const ele = playerRef.current
    setPlayerState({
      ...playerState,
      slideDuration: ((ele.currentTime / playerState.totalDuration) * 100),
      // playedTime: formatDuration(ele.currentTime)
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

  function handleMedia(id, type) {
    axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res.data.WatchCritique) {
        setCritique(true)
      }
      if (res.data.data.watchhistories === undefined) {
        AddVideoInHistory(id)
      }
      if (res?.data?.data?.video !== undefined && res?.data?.data?.video !== null) {
        setVideo(res?.data?.data?.video)
      } else {
        toast.error("Video is not available")
        // window.history.back()
      }
      setData(res?.data?.data)
      setStatus(res?.data?.data?.follow?.status)
      setPlayerState({
        ...playerState,
        slideDuration: Math.floor((res?.data?.data?.currentduration / res?.data?.data?.duration) * 100),
        currentDuration: Number(res?.data?.data?.currentduration),
        // playedTime: formatDuration(res?.data?.data?.currentduration)
      })
      playerRef.current.currentTime = res?.data?.data?.currentduration
    }).catch((err) => {
      checktoken(err);
    })
  }

  const AddVideoInHistory = (video) => {
    axios.post(`${BASEURL}/user/add/watchhistory`, { video }, {
      headers: headers()
    }).then((res) => {
    }).catch((err) => {
      checktoken(err);
    })
  }

  useEffect(() => {
    setRender(true)
    handleMedia(id, type)
    window.addEventListener('unload', updateDuration)

    // eslint-disable-next-line
  }, [])

  useEffect(() => {
    if (!render) {
      dispatch({ type: GET_SINGLE_VIDEO_REQ, payload: { type, id } })
    }

    // eslint-disable-next-line
  }, [])

  return (
    <div>
      <Toaster />
      <div id="VideoPopup" className="fixed top-0 bottom-0 start-0 end-0 bg-black z-[999]">
        <div ref={disRef} onMouseMove={handleDisplayBlock} onMouseEnter={handleDisplayBlock}>
          {status !== null &&
            <Fragment>
              {(video !== "" || video !== null) &&
                <PlayerOverlay
                  critique={critique}
                  title={data?.title}
                  subTitle={data?.seriestitle}
                  duration={data?.duration}
                  type={data?.type}
                  series={data?.seriesid}
                  status={status}
                  data={{ type, id }}
                  totalDuration={playerRef?.current?.duration}
                  currentDuration={playerRef?.current?.currentTime}
                />
              }
            </Fragment>
          }
        </div>
        <video
          className="w-full h-full object-contain"
          ref={playerRef}
          src={video}
          onClick={handlePlayPause}
          onDoubleClick={handleFullScreenMode}
          height="100%"
          autoPlay
          onEnded={handleOnEnd}
          onLoadedData={handleLoadedData}
          onTimeUpdate={handleOnTimeUpdate}
          onMouseLeave={handleDisplayNone}
          onMouseEnter={handleDisplayBlock}
          onLostPointerCapture={handleDisplayNone}
          onMouseMove={handleDisplayBlock}
        />
        {(loading) &&
          <div className="mx-auto h-full w-full grid items-center absolute top-0 place-items-center bg-[#282828]">
            <CircularProgress style={{ color: "white" }} />
          </div>
        }
        {(!loading) &&
          <div className="controlls">
            <Row className="flex-column justify-content-between g-0">
              <div className="prog-bar">
                <Slider
                  className="overflow-x-hidden"
                  value={playerState.slideDuration}
                  size="small"
                  min={0}
                  step={0.01}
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
                        {formatDuration(isNaN(playerRef?.current?.duration) ? 0 : playerRef?.current?.duration)}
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
                      <Button onClick={() => {
                        setPlayerState({ ...playerState, visibility: !playerState.visibility })
                        handleVisiblity()
                      }}>
                        {playerState.visibility ?
                          <VisibilityIconOff /> :
                          <VisibilityIcon />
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
        }
      </div>
    </div>
  );
}

export default VideoPopup;