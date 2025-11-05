import { VideoSkeleton, BannerSkeleton } from '../../components/frontend/Skeleton';
import { BASEURL, checktoken, headers, isUserLogin } from '../../utils/helper';
import { Media1, TopBanner } from '../../components/frontend/Media';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Modal, Spinner } from 'react-bootstrap';
import Toaster from '../../components/common/Toaster';
import { Fragment, useState, useEffect } from 'react';
import { Container, Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';

const AuthorContent = () => {
  const { author } = useParams()
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()
  const [videoId, setVideoId] = useState("")
  const [playlists, setPlaylists] = useState([])
  const [showModal, setShowModal] = useState(false)
  const { role } = useSelector(state => state.AuthSlice)
  const [checkedPlaylist, setCheckedPlaylist] = useState([])
  const [listLoading, setListLoading] = useState(false)


  const handleWatch = (e, type, id) => {
    e.preventDefault()
    navigate(`${role === 'user' ? '/user' : '/admin'}/video/player/${type}/${id}`)
  }

  const addToPlaylistBtn = (e, type, id) => {
    setListLoading(false)
    e.preventDefault()
    setVideoId(id)
    setShowModal(true);
    updatedPlaylist(type, id)
  }

  const playlistList = () => {
    setPlaylists([])
    axios.get(`${BASEURL}/user/playlists`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setPlaylists(res.data.data)
        setListLoading(true)
      }
    }).catch((err) => {
      checktoken(err);
      setListLoading(true)
    })
  }

  const updatedPlaylist = (type, id) => {
    axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
      headers: headers()
    }).then((res) => {
      findCheckedPlaylist(res?.data?.data);
    }).catch((err) => {
      checktoken(err);
      setListLoading(true)
    })
  }

  const findCheckedPlaylist = (data) => {
    setCheckedPlaylist([]);
    let arr = []
    data.favorites !== undefined && arr.push('favorites')
    data.watchlaters !== undefined && arr.push('watchlaters')
    const playlistitem = data?.playlistitems.map(({ playlist }) => playlist)
    arr = [...arr, ...playlistitem]
    setCheckedPlaylist(arr);
    playlistList()
  }

  const handleAddRemoveVideo = (e, playlist) => {
    if (e.target.checked) {
      addToPlaylist(playlist, videoId, 46)
    } else {
      removeFromPlaylist(playlist, videoId, 46)
    }
  }

  const addToPlaylist = (playlist, video, duration = 0) => {
    const formData = { playlist, video, duration }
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

  const addToWatchLater = (video, duration) => {
    const formData = { video, duration }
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
      addToWatchLater(videoId, 0)
    } else {
      removeFromWatchLater(videoId)
    }
  }

  const addToFavourite = (video, duration) => {
    const formData = { video, duration }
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
      addToFavourite(videoId, 0)
    } else {
      removeFromFavourite(videoId)
    }
  }

  const getContent = (author) => {
    setIsLoading(false)
    axios(`${BASEURL}/author/content/${author}`)
      .then((res) => {
        setData(res.data?.data)
      }).catch((err) => {
      }).finally(() => {
        setIsLoading(true)
      })
  }

  useEffect(() => {
    author && getContent(author)

    //eslint-disable-next-line
  }, [])

  return (
    <div id="Author-content">
      <Toaster />
      <section className="main-sec position-relative py-10">
        {isLoading ?
          <TopBanner
            leadTitle={data?.author?.name}
            html={data?.author?.about}
          />
          : <BannerSkeleton />
        }
      </section>

      <section className="sec videos-gallary py-10">
        <Container>
          <Grid container columnSpacing={2} rowSpacing={3}>
            {isLoading ?
              data?.videos?.map((item, index) => (
                <Fragment key={index}>
                  <Grid item key={index} xs={12} sm={6} md={3}>
                    <Media1
                      type={item?.type}
                      title={item?.title}
                      author={data?.author}
                      duration={item?.duration}
                      thumbnail={item?.thumbnail}
                      totalEpisode={item?.totalEpisode}
                      handleWatch={(e) => handleWatch(e, item?.type, item?._id)}
                      userLogin={item?.totalEpisode === undefined && isUserLogin}
                      addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.type, item?._id)}
                      slug={item?.type === "series" ? `/episodes/${item?.slug}` : `/videos/${item?.slug}`}
                    />
                  </Grid>
                </Fragment>
              )) :
              <Fragment>
                {new Array(4).fill(0).map((_, i) => (
                  <Grid item key={`item-${i}`} xs={12} sm={6} md={3}>
                    <VideoSkeleton />
                  </Grid>
                ))
                }
              </Fragment>
            }
          </Grid>
        </Container>
      </section>

      <Modal show={showModal} onHide={() => {
        setShowModal(false)
      }} className="video-modal" style={{ zIndex: "9999" }}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add to Playlist..</Modal.Title>
        </Modal.Header>
        {listLoading ?
          <Modal.Body>
            <Form.Check type="checkbox" label="Favorite" id="favorite" onClick={handleAddRemoveFavourite} defaultChecked={checkedPlaylist.includes('favorites')} />
            <Form.Check type="checkbox" label="Watch Later" id="watch-later" onClick={handleAddRemoveWatchLater} defaultChecked={checkedPlaylist.includes('watchlaters')} />
            {playlists?.length > 0 && playlists.map((item, index) => (
              <Form.Check
                key={index}
                type="checkbox"
                label={item.title}
                id={item.slug}
                onClick={(e) => { handleAddRemoveVideo(e, item._id) }}
                defaultChecked={checkedPlaylist.includes(item._id)}
              />
            ))
            }
          </Modal.Body> :
          <Modal.Body className="text-center p-5">
            <Spinner style={{ color: "#003366" }} />
          </Modal.Body>
        }
      </Modal>
    </div>
  )
}

export default AuthorContent;