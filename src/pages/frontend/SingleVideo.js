import { BASEURL, checktoken, languages, headers, isUserLogin } from '../../utils/helper';
import { BannerSkeleton, VideoSkeleton } from '../../components/frontend/Skeleton';
import { Dialog, DialogActions, DialogContent, IconButton, Button as MuiButton } from "@mui/material"
import { Modal, Container, Row, Col, Stack, Button } from 'react-bootstrap';
import VideoPlayer from '../../components/frontend/Popup/VideoPlayer';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TextLoader from '../../components/common/TextLoader';
import TranslateIcon from '@mui/icons-material/Translate';
import { Media1 } from '../../components/frontend/Media';
import Toaster from '../../components/common/Toaster';
import { Fragment, useEffect, useState } from 'react';
import AudioPlayer from 'react-h5-audio-player';
import { icons } from '../../assets/js/icons';
import { images } from '../../assets/images';
import Select from "react-dropdown-select";
import { useSelector } from 'react-redux';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios';

function SingleVideo() {
  const cookies = new Cookies()
  const navigate = useNavigate()
  const { videoslug } = useParams()
  const [chat, setChat] = useState([])
  const [data, setData] = useState([])
  const [audio, setAudio] = useState('')
  const [show, setShow] = useState(false)
  const [dialog, setDialog] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const urlRegex = />(https?:\/\/[^\s]+)</g;
  const [content, setContent] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const user = useSelector(state => state.AuthSlice)
  const [isTranslate, setIsTranslate] = useState(false)
  const { role } = useSelector(state => state.AuthSlice)
  const [controller, setController] = useState(new AbortController())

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
      //eslint-disable-next-line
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

  function handleMedia(id, type) {
    const token = cookies.get('auth')
    axios.get(`${BASEURL}/admin/item/file/${type}/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    }).then((res) => {
      // setVideo(res?.data?.data?.video)
      setAudio(res?.data?.data?.audio)
      setShow(true)
    }).catch((err) => {
      checktoken(err);
      console.log(err);
    })
  }

  const VideoItem = () => {
    axios(`${BASEURL}/videos/${videoslug}`).then((res) => {
      setData(res.data);
      // setVideo(res.data?.data?.preview)
      setContent(res?.data?.data?.description)
      setIsLoading(true)
    }).catch((err) => console.log(err))
  }

  useEffect(() => {
    const userplan = user?.currentplan?.plankey;
    if (!user?.currentplan) {
      setIsLoading(true)
      navigate('/membership')
    } else if ((userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
      setIsLoading(true)
      navigate('/membership')
    } else if ((userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
      VideoItem()
    } else if ((userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual')) {
      VideoItem()
    } else {
      setIsLoading(true)
      navigate('/membership')
    }

    //eslint-disable-next-line
  }, [navigate])
  return (
    <div id="SingleVideo">
      <Toaster />
      {spinner === true && <TextLoader />}
      <section className="main-sec position-relative py-3">
        {isLoading ?
          <Fragment>
            <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
              <img src={data?.data?.banner ?? images.defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
            </div>
            <Container className="position-relative z-1 text-white h-100">
              <Row className="h-100 flex-column gap-2">
                <Col md={12}>
                  <h1 className="lead-title">{data?.data?.title}</h1>
                </Col>
                <Col md={8}>
                  <div className="lead-sub-title author">
                    <span><b>Author :</b> {data?.data?.author?.name}</span>
                  </div>
                </Col>
                <Col>
                  <p className="lead-para">{data?.data?.subtitle}</p>
                </Col>
                <Col md={8}>
                  <Stack direction="horizontal" gap={3}>
                    {(!isUserLogin) &&
                      <Fragment>
                        {(data?.data?.type === "audio") &&
                          <Link className="primary-btn" to="/signup">{`Sign Up to Play`}</Link>
                        }
                      </Fragment>
                    }
                    {(data?.data?.type === "video" || data?.data?.type === "series") &&
                      <Fragment>
                        {!isUserLogin ?
                          <Link className="primary-btn" to={`${role === 'admin' ? '/admin' : '/user'}/video/player/${data?.data?.type}/${data?.data?._id}`}>Login to Start Watching</Link> :
                          <Link className="border-btn text-uppercase" to={`${role === 'user' ? '/user' : '/admin'}/video/player/${data?.data?.type}/${data?.data?._id}`}>Watch now</Link>
                        }
                        {(data?.data?.preview && isUserLogin) &&
                          <Button className="border-btn ps-2 pe-3" onClick={() => {
                            setDrawer(true)
                          }}>Preview</Button>
                        }
                      </Fragment>
                    }
                  </Stack>
                </Col>
              </Row>
            </Container>
            {(data?.data?.preview && !isUserLogin) &&
              <div className="preview-btn position-absolute z-1">
                <Button className="primary-btn ps-2 pe-3" onClick={() => {
                  setDrawer(true)
                }}>
                  {icons?.MuiPlay}Preview
                </Button>
              </div>
            }
          </Fragment>
          : <BannerSkeleton />
        }
      </section>

      {isUserLogin &&
        <section className="pt-5">
          <Container>
            <Stack direction="horizontal" gap={4}>
              {isTranslate === true ?
                <Button className="btn-thm-1" onClick={() => {
                  handleStopStream(); setIsTranslate(false); setChat([]); VideoItem()
                }}>
                  <span><TranslateIcon /></span>
                  <span>Reset</span>
                </Button> :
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
              {data?.WatchCritique ?
                <MuiButton onClick={() => {
                  navigate(`/watch/critique/${data?.data?._id}`)
                }} variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Watch critiques</MuiButton> :
                <MuiButton
                  onClick={() => { setDialog({ open: true, msg: "This episode has no critique yet" }) }}
                  variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Watch critiques</MuiButton>
              }
              {data?.tags ?
                <MuiButton onClick={() => navigate(`/quaran/search/${data?.data?._id}`)} variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Quaran Research <span className='tag-text ms-2'>Beta</span></MuiButton>
                :
                <MuiButton
                  onClick={() => { setDialog({ open: true, msg: "This episode has no Quaran Research yet" }) }}
                  variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Quaran Research <span className='tag-text ms-2'>Beta</span></MuiButton>
              }
            </Stack>
          </Container>
        </section>
      }

      <section className="py-5">
        <Container>
          <Row className="mb-5">
            <Col md={8} className="video-detail">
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
            </Col>
            {(isLoading && !isUserLogin) &&
              <Col sm={12}>
                <div className="text-center py-5">
                  <Link className="primary-btn me3" to="/signup">Sign up to watch</Link>
                </div>
              </Col>
            }
          </Row>

          <Row className="pb-4">
            <Col sm={12}>
              <Row>
                {isLoading ?
                  data.realted.map((item, index) => item._id !== data?.data?._id && (
                    <Col key={index} md={6} lg={3} className="mb-4">
                      <Media1
                        type={item.type}
                        title={item.title}
                        author={item.author}
                        duration={item.duration}
                        thumbnail={item.thumbnail}
                        slug={`/videos/${item.slug}`}
                      />
                    </Col>
                  )) :
                  <Fragment>
                    <Col md={6} lg={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={6} lg={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={6} lg={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                    <Col md={6} lg={3} className="mb-4">
                      <VideoSkeleton />
                    </Col>
                  </Fragment>
                }
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {((data?.data?.type === "video" || data?.data?.type === "series")) &&
        <VideoPlayer videoSrc={data?.data?.preview ?? ''} open={drawer} onClose={() => { setDrawer(false) }} />
      }
      {data?.data?.type !== "doc" &&
        <Modal show={show} onHide={() => {
          setShow(false)
        }} size="lg">
          <Modal.Body>
            {(data?.data?.type === "audio" && isUserLogin) ?
              <AudioPlayer className="aud" autoPlay src={audio ?? ''} onPlay={e => console.log("audio")} /> :
              (data?.data?.type === "audio" && !isUserLogin) &&
              <AudioPlayer className="prev" autoPlay src={data?.data?.preview ?? ''} onPlay={e => console.log("preview")} />
            }
          </Modal.Body>
        </Modal>
      }
      <Dialog
        open={dialog?.open}
        maxWidth="xs"
        fullWidth
      >
        <DialogActions className="border-b-[1px] border-border">
          <IconButton size="small" className="capitalize bg-primary-light hover:bg-primary-main text-white" onClick={() => { setDialog({ open: false }) }}>{icons.MuiClose}</IconButton>
        </DialogActions>
        <DialogContent className="text-center font-semibold text-2xl">{dialog?.msg}</DialogContent>
      </Dialog>
      {/* {data?.data?.type === "doc" &&
        <Modal id="doc-viewer" show={show} onHide={() => setShow(false)} size="lg" fullscreen>
          <Modal.Body>
            <iframe src={`${doc}#toolbar=0`} title="title" style={{ width: "100%", height: "100%" }}></iframe>
          </Modal.Body>
        </Modal>
      } */}

      {/* <VideoPlayer videoSrc={video} open={show} onClose={() => setShow(false)} /> */}
    </div>
  )
}

export default SingleVideo;