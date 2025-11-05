import { Container, Row, Col, Stack, Button, Modal, Form, Spinner } from 'react-bootstrap';
import { BASEURL, checktoken, headers, isUserLogin, languages } from '../../utils/helper';
import { BannerSkeleton, VideoSkeleton } from '../../components/frontend/Skeleton';
import { Skeleton, Tab, Tabs, Select as MuiSelect, MenuItem } from '@mui/material';
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined';
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import defaultVidThumb from '../../assets/images/pages/default-video.jpg';
import NotificationsOffIcon from '@mui/icons-material/NotificationsOff';
import VideoPlayer from '../../components/frontend/Popup/VideoPlayer';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Media1 } from '../../components/frontend/Media';
import { useNavigate, useParams } from 'react-router-dom';
import TextLoader from '../../components/common/TextLoader';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import TranslateIcon from '@mui/icons-material/Translate';
import Toaster from '../../components/common/Toaster';
import { useEffect, useState, Fragment } from 'react';
import { images } from '../../assets/images';
import Select from "react-dropdown-select";
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';

function SingleSeries() {
  const navigate = useNavigate()
  const [data, setData] = useState([])
  const [chat, setChat] = useState([])
  const [value, setValue] = useState(0)
  const [show, setShow] = useState(false)
  const [season, setSeason] = useState(1)
  const urlRegex = />(https?:\/\/[^\s]+)</g
  const [videoId, setVideoId] = useState("")
  const [content, setContent] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [playlists, setPlaylists] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const user = useSelector(state => state.AuthSlice)
  const [isTranslate, setIsTranslate] = useState(false)
  const [listLoading, setListLoading] = useState(false)
  const { role } = useSelector(state => state.AuthSlice)
  const { categoryslug, itemslug, seasonslug } = useParams()
  const [checkedPlaylist, setCheckedPlaylist] = useState([])
  const [seriesFollowStatus, setSeriesFollowStatus] = useState(null)
  const [controller, setController] = useState(new AbortController())
  const userplan = user?.currentplan?.plankey;

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const getFollowStatus = (id) => {
    if (!isUserLogin) {
      return false
    }
    axios(`${BASEURL}/user/subscribed/series/${id}`, {
      headers: headers()
    })
      .then((res) => {
        setSeriesFollowStatus(res?.data?.data?.status)
      })
      .catch((err) => console.log(err));
  }

  const handleFollowSeries = (series, status) => {
    axios.get(`${BASEURL}/subscribe/series/${series}/${status === 1 ? 0 : 1}`, {
      headers: headers()
    }).then((res) => {
      getFollowStatus(data.data._id)
    }).catch((err) => {
      checktoken(err);
      console.log(err);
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

  const TranslateText = async (language) => {
    setSpinner(true)
    try {
      const message = JSON.stringify({ language, content });
      const response = await fetch(`${BASEURL}/user/translate/text`, {
        method: 'POST',
        responseType: 'stream',
        signal: controller.signal,
        headers: headers(),
        body: message,
      });
      // eslint-disable-next-line
      const readData = response.body.pipeThrough(new TextDecoderStream()).getReader();
      setIsTranslate(true)
      setSpinner(false)
      let aiRes = '';
      while (true) {
        const { done, value } = await readData.read();
        if (done) { break; }
        aiRes += value;
        setChat([...chat, { airesponse: aiRes }]);
      }
    } catch (err) {
      checktoken(err);
      setSpinner(false)
      if (err?.response?.data?.error !== undefined) {
        toast.error(err.response.data.error);
      }
    }
  }

  const handleStopStream = (e) => {
    controller.abort()
    setController(new AbortController())
  };

  const SeriesItem = () => {
    axios(`${BASEURL}/seriesitem/${itemslug}?season=${seasonslug ? seasonslug : ''}`, {
      headers: headers()
    }).then((res) => {
      setData(res.data);
      setContent(res.data?.data?.description)
      setIsLoading(true)
      getFollowStatus(res.data.data._id)
    }).catch((err) => {
      console.log(err)
      setIsLoading(true)
    });
  }

  useEffect(() => {
    SeriesItem()
    //eslint-disable-next-line
  }, [navigate])

  return (
    <div id="SingleSeries">
      <Toaster />
      {spinner === true && <TextLoader />}
      <section className="main-sec position-relative py-3">
        {isLoading ?
          <Fragment>
            <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
              <img src={data?.data?.banner ?? images?.defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
            </div>
            <Container className="position-relative z-1 text-white h-100">
              <Row className="h-100 flex-column gap-2">
                <Col md={12}>
                  <h1 className="lead-title">{data?.data?.title}</h1>
                </Col>
                <Col md={8}>
                  <div className="lead-sub-title">
                    <span>{data?.data?.totalSeasons}</span> Seasons .
                    <span> {data?.data?.totalEpisode}</span> Episodes
                  </div>
                  <div className="lead-sub-title author">
                    <span><b>Author :</b> {data?.data?.author?.name}</span>
                  </div>
                </Col>
                <Col>
                  <p className="lead-para">
                    <span className="f-letter">
                      {data?.data?.subtitle}
                    </span>
                  </p>
                </Col>
              </Row>
            </Container>
          </Fragment> :
          <BannerSkeleton />
        }
      </section>

      {isUserLogin &&
        <section className="pt-5">
          <Container>
            <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
              <Tab label="Series Info" id="simple-tab-1" aria-controls="simple-tabpanel-1" />
              <Tab label="Related" id="simple-tab-2" aria-controls="simple-tabpanel-2" />
            </Tabs>
            <div role="tabpanel" hidden={value !== 0} id="simple-tabpanel-1" aria-labelledby="simple-tab-1" className="pt-5">
              <Stack direction="horizontal" gap={4}>
                {(seriesFollowStatus === undefined || seriesFollowStatus === null || seriesFollowStatus === 0) &&
                  <Button className="btn-thm-1" onClick={() => { handleFollowSeries(data?.data?._id, seriesFollowStatus ?? 0) }}>
                    <span><NotificationsIcon /></span>
                    <span>Follow Series</span>
                  </Button>
                }
                {seriesFollowStatus === 1 &&
                  <Button className="btn-thm-1" onClick={() => { handleFollowSeries(data?.data?._id, seriesFollowStatus ?? 0) }}>
                    <span><NotificationsOffIcon /></span>
                    <span>Following Series</span>
                  </Button>
                }
                <Button className="btn-thm-1">
                  <span><ChatBubbleOutlinedIcon /></span>
                  <span>View Comments</span>
                </Button>
                {data?.activeseason?.trailer !== null &&
                  <Button onClick={() => setShow(true)} className="btn-thm-1">
                    <span><PlayArrowIcon /></span>
                    <span>Trailer</span>
                  </Button>
                }

                {isTranslate === true &&
                  <Button className="btn-thm-1" onClick={() => {
                    handleStopStream(); setIsTranslate(false); setChat([]); SeriesItem()
                  }}>
                    <span><TranslateIcon /></span>
                    <span>Reset</span>
                  </Button>}
                {((userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi') || (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual')) && isTranslate === false &&
                  <div className="btn-thm-1 d-flex align-items-center">
                    <span><TranslateIcon /></span>
                    <Select
                      className="shadow-sm multiselect-dropdown"
                      style={{ width: '200px' }}
                      options={languages}
                      searchable={true}
                      placeholder="Choose a language"
                      labelField="value"
                      valueField="value"
                      onChange={(value) => { TranslateText(value.map(({ value }) => value)[0]) }} />
                  </div>
                }
              </Stack>
            </div>
            <div role="tabpanel" hidden={value !== 1} id="simple-tabpanel-2" aria-labelledby="simple-tab-2" className="pt-5">
              <Row>
                <Col md={3} className="mb-4">
                  <VideoSkeleton />
                </Col>
                <Col md={3} className="mb-4">
                  <VideoSkeleton />
                </Col>
                <Col md={3} className="mb-4">
                  <VideoSkeleton />
                </Col>
                <Col md={3} className="mb-4">
                  <VideoSkeleton />
                </Col>
              </Row>
            </div>

          </Container>
        </section>
      }

      <section className="py-5">
        <Container>
          <Row>
            {!isUserLogin &&
              <Fragment>
                <Col sm={12}>
                  <h2 className="primary-title">Show Details</h2>
                </Col>
                <Col md={6}>
                  <div className="vid-preview pe-5">
                    {isLoading ?
                      <div className="vid-wrapper rounded overflow-hidden shadow position-relative">
                        {(data?.data?.banner === "" || data?.data?.banner === null) ?
                          <img src={defaultVidThumb} alt="img" /> :
                          <img src={data?.data?.banner} alt="img" />
                        }
                        {(data?.activeseason !== null) &&
                          <Fragment>
                            {(data?.activeseason?.trailer !== null && data?.activeseason?.trailer !== undefined && data?.activeseason?.trailer !== "") &&
                              <div className="vid-wrapper-overlay position-absolute top-0 bottom-0 start-0 end-0 d-grid" onClick={() => setShow(true)}>
                                <PlayArrowOutlinedIcon className="fs-3 me-2" />
                              </div>
                            }
                          </Fragment>
                        }
                      </div> :
                      <Skeleton animation="wave" variant="rounded" style={{ height: "300px" }} />
                    }
                  </div>
                </Col>
              </Fragment>
            }
            <Col md={6}>
              <div>
                {isTranslate === true &&
                  <Fragment>
                    {chat.map((item, index) => (
                      <div key={index} className="paragraph streaming-res" dangerouslySetInnerHTML={{ __html: item.airesponse.replaceAll(urlRegex, '>Click Here</a><') }} />
                    ))}
                  </Fragment>

                }
                {isTranslate === false &&
                  <div className="paragraph" dangerouslySetInnerHTML={{ __html: content.replaceAll(urlRegex, '>Click Here</a><') }} />
                }
              </div>
            </Col>
          </Row>

          <Row className="py-4">
            <Col sm={12}>
              {(data?.data?.seasons && data?.data?.seasons.length > 1) &&
                <Fragment>
                  <h2 className="primary-title">Seasons</h2>
                  <MuiSelect
                    size="small"
                    value={season}
                    className="min-w-[200px] mb-3"
                    onChange={(e) => {
                      setSeason(e.target.value)
                      navigate(`/${categoryslug}/${itemslug}/${e.target.value}`)
                    }}
                  >
                    {
                      data?.data?.seasons?.map((item, i) => (
                        <MenuItem key={i} value={item?.title}>{item?.name}</MenuItem>
                      ))
                    }
                  </MuiSelect>
                </Fragment>
              }
            </Col>

            <Col sm={12}>
              <Row>
                {isLoading ?
                  <Fragment>
                    {data?.videos?.length > 0 &&
                      <div className="series-name mb-2">{data?.data?.title} -
                        <span className="fw-bold"> Season {data?.activeseason?.title}
                        </span> Episodes
                      </div>
                    }
                    {data?.videos?.map((item, index) => (
                      <Col key={index} lg={3} md={6} className="mb-4">
                        <Media1
                          customtype={'video'}
                          type={item?.type}
                          badge={false}
                          userLogin={isUserLogin}
                          reactBtns={false}
                          title={item?.title}
                          author={item?.author}
                          slug={`/episodes/${item?.slug}`}
                          thumbnail={item?.thumbnail}
                          duration={item?.duration}
                          episode={item?.episode}
                          addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.type, item?._id)}
                          handleWatch={(e) => handleWatch(e, item?.type, item?._id)}
                        />
                      </Col>
                    ))
                    }
                  </Fragment> :
                  <Fragment>
                    <Col md={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                  </Fragment>
                }
              </Row>
            </Col>
          </Row>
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
            {playlists?.length > 0 &&
              <Fragment>
                {playlists.map((item, index) => (
                  <Fragment key={index}>
                    <Form.Check
                      key={index}
                      type="checkbox"
                      label={item.title}
                      id={item.slug}
                      onClick={(e) => { handleAddRemoveVideo(e, item._id) }}
                      defaultChecked={checkedPlaylist.includes(item._id)}
                    />
                  </Fragment>

                ))}
              </Fragment>
            }
          </Modal.Body> :
          <Modal.Body className="text-center p-5">
            <Spinner style={{ color: "#003366" }} />
          </Modal.Body>
        }
      </Modal>

      <VideoPlayer videoSrc={data?.activeseason?.trailer ?? ''} open={show} onClose={() => setShow(false)} />
    </div>
  )
}

export default SingleSeries;