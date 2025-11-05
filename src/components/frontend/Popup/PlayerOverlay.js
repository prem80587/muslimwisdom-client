import { Avatar, Dialog, DialogActions, DialogContent, IconButton, Menu, Button as MuiBtn } from "@mui/material";
import NotificationsOffRoundedIcon from '@mui/icons-material/NotificationsOffRounded';
import { BASEURL, checktoken, formatDuration, headers } from '../../../utils/helper';
import ArrowBackIosNewRoundedIcon from '@mui/icons-material/ArrowBackIosNewRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import ChatBubbleRoundedIcon from '@mui/icons-material/ChatBubbleRounded';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import { Button, Form, Modal, Stack } from 'react-bootstrap';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { Fragment, useEffect, useState } from 'react';
import Toaster from '../../common/Toaster';
import { useSelector } from "react-redux";
import { toast } from 'react-toastify';
import axios from 'axios';
import {
  FacebookIcon, FacebookShareButton,
  LinkedinIcon, LinkedinShareButton,
  WhatsappIcon, WhatsappShareButton,
  TelegramIcon, TelegramShareButton,
} from "react-share";
import { icons } from '../../../assets/js/icons';

const { MuiSlowMotionVideo } = icons

export function handleVisiblity() {
  const ele = document.getElementById("PlayerOverlay")
  if (ele.style.display !== "none") {
    ele.style.display = "none"
  } else {
    ele.style.display = "block"
  }
}

function PlayerOverlay({ title, subTitle, totalDuration, currentDuration, type, series, status, data, critique }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false);
  const [playlists, setPlaylists] = useState([]);
  const [showModal, setShowModal] = useState(false)
  const [shareModel, setShareModal] = useState(false)
  const newTotalDuration = formatDuration(totalDuration)
  const [playlistTitle, setPlaylistTitle] = useState("")
  const [checkedPlaylist, setCheckedPlaylist] = useState([])
  const { singleVideo } = useSelector(state => state.VideoSlice)
  const [seriesFollowStatus, setSeriesFollowStatus] = useState(1)
  const [showCreatePlaylistModal, setShowCreatePlaylistModal] = useState(false)
  const videoUrl = `https://muslimwisdom.net/${pathname}`

  const handleMedia = (id, type) => {
    axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
      headers: headers()
    }).then((res) => {
      setSeriesFollowStatus(res?.data?.data?.follow?.status)
    }).catch((err) => {
      checktoken(err);
    })
  }

  const handlePlaylistBtn = () => {
    setShowModal(true)
    updatedPlaylist(data.id, data.type)
    playListList()
  }

  const playListList = () => {
    axios.get(`${BASEURL}/user/playlists`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setPlaylists(res.data.data);
      }
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        // toast.error(err.response.data.error);
      }
    })
  }

  const updateDuration = () => {
    const formData = {
      video: data.id,
      currentduration: currentDuration
    }
    axios.post(`${BASEURL}/user/video/duration/add`, formData, {
      headers: headers()
    }).then((res) => {
    }).catch((err) => {
      console.log(err);
    })
  }

  const handleback = () => {
    updateDuration()
    window.history.back()
  }

  const addToPlaylist = (playlist, video, duration = 0) => {
    const formData = {
      playlist,
      video,
      duration
    }
    axios.post(`${BASEURL}/add/playlist/item`, formData, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const removeFromPlaylist = (playlist, video) => {
    axios.delete(`${BASEURL}/delete/playlist/item/${playlist}/${video}`, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const handleAddRemoveVideo = (e, playlist) => {
    if (e.target.checked) {
      addToPlaylist(playlist, data.id, 46)
    } else {
      removeFromPlaylist(playlist, data.id, 46)
    }
  }

  const handleFollowSeries = (series, status) => {
    axios.get(`${BASEURL}/subscribe/series/${series}/${status === 1 ? 0 : 1}`, {
      headers: headers()
    }).then((res) => {
      res?.data?.success &&
        handleMedia(data.id, data.type)
    }).catch((err) => {
      checktoken(err);
      console.log(err);
    })
  }

  const CreatePlaylist = () => {
    axios.post(`${BASEURL}/create/playlist`, { title: playlistTitle }, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        toast.success(res.data.msg);
      }
      setShowModal(false);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const addToWatchLater = (video, duration) => {
    const formData = {
      video,
      duration
    }
    axios.post(`${BASEURL}/add/watchlater/`, formData, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const removeFromWatchLater = (video) => {
    axios.delete(`${BASEURL}/delete/watchlater/${video}`, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const handleAddRemoveWatchLater = (e) => {
    if (e.target.checked) {
      addToWatchLater(data.id, currentDuration)
    } else {
      removeFromWatchLater(data.id)
    }
  }

  const addToFavourite = (video, duration) => {
    const formData = {
      video,
      duration
    }
    axios.post(`${BASEURL}/add/favorite`, formData, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const removeFromFavourite = (video) => {
    axios.delete(`${BASEURL}/delete/favorite/${video}`, {
      headers: headers(),
    }).then((res) => {
      toast.success(res?.data?.msg);
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const handleAddRemoveFavourite = (e) => {
    if (e.target.checked) {
      addToFavourite(data.id, currentDuration)
    } else {
      removeFromFavourite(data.id)
    }
  }

  const leadingZeroFormatter = new Intl.NumberFormat(undefined, {
    minimumIntegerDigits: 2,
  })

  function updatedPlaylist(id, type) {
    axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
      headers: headers()
    }).then((res) => {
      findCheckedPlaylist(res?.data?.data);
    }).catch((err) => {
      checktoken(err);
    })
  }

  const findCheckedPlaylist = (data) => {
    const arr = []
    data.favorites !== undefined && arr.push('favorites')
    data.watchlaters !== undefined && arr.push('watchlaters')
    data?.playlistitems.map((item, index) =>
      arr.push(item.playlist)
    )
    setCheckedPlaylist(arr);
  }

  const handleShare = (event) => {
    console.log(event);
    setAnchorEl(event.currentTarget);
    setShareModal(true)
  }

  const navigateToAuthor = (slug) => {
    navigate(`/author-content/${slug}`)
  }

  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    updatedPlaylist(data.id, data.type)
    setSeriesFollowStatus(status)

    // eslint-disable-next-line
  }, [])

  return (
    <Fragment>
      <Toaster />
      <div id="PlayerOverlay" className="player-overlay-container">
        <Stack>
          <Button className="ps-0 btn-thm-1 back-btn d-flex align-items-center" onClick={handleback}>
            <ArrowBackIosNewRoundedIcon />
            <span>Back</span>
          </Button>
          {title &&
            <Link><h4>{title}</h4></Link>
          }
          {subTitle &&
            <Link><h5>{subTitle}</h5></Link>
          }
          {newTotalDuration &&
            <p>
              {newTotalDuration?.hrs >= 0 &&
                <span>{leadingZeroFormatter.format(newTotalDuration.hrs)} Hrs : </span>
              }
              {newTotalDuration?.mins >= 0 &&
                <span>{leadingZeroFormatter.format(newTotalDuration.mins)} Mins : </span>
              }
              {newTotalDuration?.sec >= 0 &&
                <span>{leadingZeroFormatter.format(newTotalDuration.sec)} Sec</span>
              }
            </p>
          }
          <MuiBtn variant="text"
            startIcon={<AddRoundedIcon />}
            style={{ backgroundColor: "transparent" }}
            onClick={handlePlaylistBtn}
            disableRipple
          >
            <span className="btn-lbl">Add to Playlist</span>
          </MuiBtn>
          {type === "series" &&
            <Fragment>
              {(seriesFollowStatus === undefined || seriesFollowStatus === null || seriesFollowStatus === 0) &&
                <MuiBtn variant="text"
                  className={`series-status-${status}`}
                  startIcon={<NotificationsRoundedIcon />}
                  style={{ backgroundColor: "transparent" }}
                  onClick={() => { handleFollowSeries(series, seriesFollowStatus ?? 0) }}
                  disableRipple
                >
                  <span className="btn-lbl">Follow Series</span>
                </MuiBtn>
              }
              {seriesFollowStatus === 1 &&
                <MuiBtn variant="text"
                  className={`series-status-${status}`}
                  startIcon={<NotificationsOffRoundedIcon />}
                  style={{ backgroundColor: "transparent" }}
                  onClick={() => { handleFollowSeries(series, seriesFollowStatus ?? 0) }}
                  disableRipple
                >
                  <span className="btn-lbl">Following Series</span>
                </MuiBtn>
              }
            </Fragment>
          }
          <MuiBtn variant="text"
            startIcon={<ShareRoundedIcon />}
            style={{ backgroundColor: "transparent" }}
            onClick={handleShare}
            disableRipple
          >
            <span className="btn-lbl">Share</span>
          </MuiBtn>
          <Menu
            anchorEl={anchorEl}
            className="z-[9999]"
            id="account-menu"
            open={shareModel}
            // open={shareModel}
            onClose={() => setShareModal(false)}
            onClick={() => setShareModal(false)}
            transformOrigin={{ horizontal: 'left', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'center', vertical: 'top' }}
            sx={{
              '& .MuiAvatar-root': {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              '&::before': {
                content: '""',
                display: 'block',
                position: 'absolute',
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: 'background.paper',
                transform: 'translateY(-50%) rotate(45deg)',
                zIndex: 0,
              },
            }}
          >
            <Stack direction="horizontal" gap={2}>
              <WhatsappShareButton
                url={videoUrl}
                title={title}
                separator=":: "
                className="Demo__some-network__share-button"
              >
                <WhatsappIcon size={32} round />
              </WhatsappShareButton>

              <FacebookShareButton
                url={videoUrl}
                className="Demo__some-network__share-button"
              >
                <FacebookIcon size={32} round />
              </FacebookShareButton>

              <LinkedinShareButton
                url={videoUrl}
                className="Demo__some-network__share-button"
              >
                <LinkedinIcon size={32} round />
              </LinkedinShareButton>

              <TelegramShareButton
                url={videoUrl}
                title={title}
                className="Demo__some-network__share-button"
              >
                <TelegramIcon size={32} round />
              </TelegramShareButton>
            </Stack>
          </Menu>
          <MuiBtn variant="text"
            startIcon={<ChatBubbleRoundedIcon />}
            style={{ backgroundColor: "transparent" }}
            disableRipple
          >
            <span className="btn-lbl">Comment</span>
          </MuiBtn>

          <MuiBtn variant="text"
            startIcon={<Avatar
              alt={singleVideo?.data?.authorinfo?.name}
              src={singleVideo?.data?.authorinfo?.image}
              sx={{ width: 30, height: 30 }}
            >{singleVideo?.data?.authorinfo?.name?.charAt(0)}</Avatar>}
            style={{ backgroundColor: "transparent" }}
            onClick={() => navigateToAuthor(singleVideo?.data?.authorinfo?.slug)}
            disableRipple
          >
            <span className="btn-lbl normal-case">{singleVideo?.data?.authorinfo?.name}</span>
          </MuiBtn>
          {critique ?
            <MuiBtn variant="text" onClick={() => {
              navigate(`/watch/critique/${data?.id}`)
            }}
              startIcon={MuiSlowMotionVideo}
              style={{ backgroundColor: "transparent" }}
              disableRipple
            >
              <span className="btn-lbl">Watch critiques</span>
            </MuiBtn> :
            <MuiBtn variant="text" onClick={() => setOpen(true)}
              startIcon={MuiSlowMotionVideo}
              style={{ backgroundColor: "transparent" }}
              disableRipple
            >
              <span className="btn-lbl">Watch critiques</span>
            </MuiBtn>
          }
        </Stack>
      </div>


      <Modal show={showModal} onHide={() => {
        updatedPlaylist(data.id, data.type)
        setShowModal(false)
      }} className="video-modal" style={{ zIndex: "9999" }}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add to Playlist..</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Fragment>
            <Form.Check type="checkbox" label="Favorite" id="favorite" onClick={handleAddRemoveFavourite} defaultChecked={checkedPlaylist.includes('favorites')} />
            <Form.Check type="checkbox" label="Watch Later" id="watch-later" onClick={(e) => handleAddRemoveWatchLater(e, data.id)} defaultChecked={checkedPlaylist.includes('watchlaters')} />
            {playlists?.length > 0 && playlists.map((item, index) => (
              <Form.Check
                className="capitalize"
                key={index}
                type="checkbox"
                label={item.title}
                id={item.slug}
                onClick={(e) => { handleAddRemoveVideo(e, item._id) }}
                defaultChecked={checkedPlaylist.includes(item._id)}
              />
            ))
            }
            {showCreatePlaylistModal &&
              <Fragment>
                <Form.Control className='custom-input-field my-3' type="text" placeholder="New Playlist Name" value={playlistTitle} onChange={(e) => { setPlaylistTitle(e.target.value) }} />
                {
                  playlistTitle.length < 4 ?
                    <Button className='popup-btn w-100' disabled>
                      Save New Playlist
                    </Button> :
                    <Button className='popup-btn w-100' onClick={CreatePlaylist}>
                      Save New Playlist
                    </Button>
                }
              </Fragment>
            }

          </Fragment>
          {!showCreatePlaylistModal &&
            <Button className="popup-btn mt-3 w-100" onClick={() => setShowCreatePlaylistModal(true)}>Create New Playlist</Button>
          }
        </Modal.Body>
      </Modal>

      <Dialog
        id="abc"
        open={open}
        maxWidth="xs"
        fullWidth
      >
        <DialogActions className="border-b-[1px] border-border">
          <IconButton size="small" className="capitalize bg-primary-light hover:bg-primary-main text-white" onClick={() => setOpen(false)}>{icons.MuiClose}</IconButton>
        </DialogActions>
        <DialogContent className="text-center font-semibold text-2xl">This episodes has no critique yet</DialogContent>
      </Dialog>
    </Fragment>
  )
}

export default PlayerOverlay;