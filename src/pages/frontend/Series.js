import { VideoSkeleton, BannerSkeleton } from '../../components/frontend/Skeleton';
import { OutlinedInput, Select, MenuItem, Container, Grid, Pagination } from '@mui/material';
import { BASEURL, checktoken, headers, isUserLogin } from '../../utils/helper';
import { Media1, TopBanner } from '../../components/frontend/Media';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Form, Modal, Spinner } from 'react-bootstrap';
import { Fragment, useState, useEffect } from 'react';
import Toaster from '../../components/common/Toaster';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';

function Series() {
  const { page } = useParams()
  const location = useLocation()
  const [data, setData] = useState([])
  const slug = location.pathname.slice(1)
  const [totalPage, setTotalPage] = useState(0)
  const [bannerImg, setBannerImg] = useState('')
  const [pagination, setPagination] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState('')
  const pageData = useSelector(state => state.PageSlice).find((item) => {
    if (page && item.slug === location.pathname.split('/').filter(Boolean)[0]) {
      return item;
    } else if (!page && item.slug === slug) {
      return item;
    }
  })

  const navigate = useNavigate()
  const [videoId, setVideoId] = useState("")
  const [playlists, setPlaylists] = useState([])
  const [showModal, setShowModal] = useState(false)
  const { role } = useSelector(state => state.AuthSlice)
  const [checkedPlaylist, setCheckedPlaylist] = useState([])
  const [listLoading, setListLoading] = useState(false)
  const [sort, setSort] = useState("")

  function handleSorting(value) {
    setIsLoading(false)
    axios(`${BASEURL}/series/sorting/${value}`)
      .then((res) => {
        setData(res.data.data)
        setIsLoading(true)
      })
      .catch((err) => {
        console.log(err)
      })
  }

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

  function updatedPlaylist(type, id) {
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
      addToWatchLater(videoId, 0)
    } else {
      removeFromWatchLater(videoId)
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
      addToFavourite(videoId, 0)
    } else {
      removeFromFavourite(videoId)
    }
  }

  const GetItem = (page) => {
    axios(`${BASEURL}/category/${pageData?.slug}?page=${page ? page : 1}`)
      .then((res) => {
        setData(res.data.data)
        setTotalPage(res.data.pages)
        setCurrentPage(res.data.current)
        let updatePag = [];
        for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
        setPagination(updatePag);
        setIsLoading(true)
      })
      .catch((err) => {
        console.log(err)
        setIsLoading(true)
      })
  }

  useEffect(() => {
    setBannerImg(pageData.image)
    page ? GetItem(page) : GetItem(1)

    //eslint-disable-next-line
  }, [navigate])

  return (
    <div id="Series">
      <Toaster />
      <section className="main-sec position-relative py-3">
        {isLoading ?
          <TopBanner
            banner={bannerImg}
            userLogin={isUserLogin}
            leadTitle={pageData?.name}
            leadPara={pageData?.subtitle}
          />
          : <BannerSkeleton />
        }
      </section>

      <section className="sec videos-gallary py-5">
        <Container>
          {(slug === 'series') &&
            <div className="filter-container d-inline-block mb-4">
              <Select
                size="small"
                displayEmpty
                value={sort}
                className="min-w-[100px]"
                input={<OutlinedInput />}
                onChange={(e) => {
                  setSort(e.target.value)
                  handleSorting(e.target.value)
                }}
              >
                <MenuItem value="" disabled>Sort by</MenuItem>
                <MenuItem value="A">A - Z</MenuItem>
                <MenuItem value="Z">Z - A</MenuItem>
              </Select>
            </div>
          }

          <Grid container rowSpacing={3} columnSpacing={2}>
            {isLoading ?
              data?.map((item, index) => (
                <Fragment key={index}>
                  { /* On Series Page */
                    (item.type === 'series' && item?.seriesinfo === undefined) &&
                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                      <Media1
                        customtype={'pureseries'}
                        type={item?.type}
                        thumbnail={item?.thumbnail}
                        title={item?.title}
                        slug={`/seriesitem/${item?.slug}`}
                        totalEpisode={item?.totalEpisode}
                        author={item?.authorinfo}
                      />
                    </Grid>
                  }
                  { /* Series on Docs and Films */
                    (item?.seriesinfo !== undefined && Object.keys(item?.seriesinfo).length > 0) &&
                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                      <Media1
                        customtype={'pureseries'}
                        type={item?.seriesinfo?.type}
                        thumbnail={item?.seriesinfo?.thumbnail}
                        title={item?.seriesinfo?.title}
                        slug={`/seriesitem/${item?.seriesinfo?.slug}`}
                        totalEpisode={item?.seriesinfo?.totalEpisodes}
                        author={item?.seriesinfo?.authorinfo}
                      />
                    </Grid>
                  }
                  {/* Video on Docs and Films */
                    (item?.videoinfo !== undefined && Object.keys(item?.videoinfo).length > 0) &&
                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                      <Media1
                        customtype={'video'}
                        type={item?.videoinfo?.type}
                        thumbnail={item?.videoinfo?.thumbnail}
                        slug={`/videos/${item?.videoinfo?.slug}`}
                        title={item?.videoinfo?.title}
                        author={item?.videoinfo?.authorinfo}
                        userLogin={item?.videoinfo?.type === "video" && isUserLogin}
                        duration={item?.videoinfo?.duration}
                        handleWatch={(e) => handleWatch(e, item?.videoinfo?.type, item?.videoinfo?._id)}
                        addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.videoinfo?.type, item?.videoinfo?._id)}
                      />
                    </Grid>
                  }
                  {/* 
                  {(item.type === 'video') &&
                    <Col key={index} lg={3} md={6} className="mb-4">
                      <Media1
                        type={item?.type}
                        thumbnail={item?.thumbnail}
                        slug={`/videos/${item?.slug}`}
                        title={item?.title}
                        author={item?.authorinfo}
                        userLogin={isUserLogin}
                        duration={item?.duration}
                        handleWatch={(e) => handleWatch(e, item?.type, item?._id)}
                        addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.type, item?._id)}
                      />
                    </Col>
                  }
                  {(item.type === 'series' && item?.seriesinfo !== undefined && Object?.keys(item?.seriesinfo)?.length > 0) &&
                    <Col key={index} lg={3} md={6} className="mb-4">
                      <Media1
                        type={item?.seriesinfo?.videoinfo?.type}
                        thumbnail={item?.seriesinfo?.videoinfo?.thumbnail}
                        slug={`/seriesitem/${item?.seriesinfo?.videoinfo?.slug}`}
                        title={item?.seriesinfo?.videoinfo?.title}
                        author={item?.seriesinfo?.videoinfo?.authorinfo}
                        userLogin={isUserLogin}
                        duration={item?.seriesinfo?.videoinfo?.duration}
                        handleWatch={(e) => handleWatch(e, item?.seriesinfo?.videoinfo?.type, item?.seriesinfo?.videoinfo?._id)}
                        addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.seriesinfo?.videoinfo?.type, item?.seriesinfo?.videoinfo?._id)}
                      />
                    </Col>
                  }
                  {(item.type === 'audio') &&
                    <Col key={index} md={3} className="mb-4">
                      <Media
                        slug={`/videos/${item?.slug}`}
                        thumbnail={item?.thumbnail}
                        title={item?.title}
                        duration={item?.duration}
                        type={item?.type}
                      />
                    </Col>
                  }
                  {(item?.type === 'doc') &&
                    <Col key={index} md={3} className="mb-4">
                      <Media
                        slug={`/videos/${item?.slug}`}
                        thumbnail={item?.thumbnail}
                        title={item?.title}
                        duration={false}
                        type={item?.type}
                      />
                    </Col>
                  }
                   */}
                </Fragment>
              )) :
              <Fragment>
                {new Array(4).fill(0).map((_, i) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                    <VideoSkeleton />
                  </Grid>
                ))
                }
              </Fragment>
            }
            {(pagination.length > 1) &&
              <div className="d-flex align-items-center justify-content-center mt-3 w-100">
                <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/${page ? location.pathname.split('/').filter(Boolean)[0] : slug}/${value}`)} />
              </div>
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

export default Series;