import { Box, Button, Card, Container, Dialog, DialogActions, DialogContent, Grid, Stack, Typography } from '@mui/material';
import TroubleshootRoundedIcon from '@mui/icons-material/TroubleshootRounded';
import ContactMailModal from '../../components/common/ContactMailModal'
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { BASEURL, formatDuration, headers } from '../../utils/helper';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import HomeVideoModal from '../../components/common/HomeVideoModal';
import { BannerSkeleton } from '../../components/frontend/Skeleton';
import ThumbImag from '../../assets/images/Shahid-Motahhari-4.jpg';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import defaultbanner from "../../assets/images/pages/london.jpg"
import imgIcon from "../../assets/images/islamic/other/ddh.png"
import { Fragment, useEffect, useRef, useState } from 'react';
import { addMessage } from '../../redux/slices/MessageSlice';
import { GET_HOME_VIDEOS } from '../../redux/saga/sagaConst';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { openModal } from '../../redux/slices/ModalSlice';
import { useDispatch, useSelector } from 'react-redux';
import Toaster from '../../components/common/Toaster';
import ContinuWatching from './home/ContinuWatching';
import ContinueWatched from './home/ContinueWatched';
import { Link, useNavigate } from 'react-router-dom';
import LatestSeries from './home/LatestSeries';
import "react-multi-carousel/lib/styles.css";
import SeriesItems from './home/SeriesItems';
import Recommended from './home/Recommended';
import MoreTopics from './home/MoreTopics';
import { Col, Row } from 'react-bootstrap';
import TopicItems from './home/TopicItems';
import Playlists from './home/Playlists';
import DocsFilms from './home/DocsFilms';
import NewItems from './home/NewItems';
import { Cookies } from 'react-cookie';
import Scholars from './home/Scholars';
import { toast } from 'react-toastify';
import axios from 'axios';

const bottomLinks = [
  { icon: <DocumentScannerIcon className="text-7xl text-primary-light" />, txt1: "Doc Reader", txt2: "(AI-powered tool)", slug: "/user/chat/scrapping" },
  { icon: <ArticleRoundedIcon className="text-7xl text-primary-light" />, txt1: "Article", txt2: "(AI-assisted article writing)", slug: "/user/chat/articles" },
  { icon: <TroubleshootRoundedIcon className="text-7xl text-primary-light" />, txt1: "WisdomGpt ", txt2: "(Chatgpt functionalities)", slug: "/user/chat/outside" },
  { icon: <TroubleshootRoundedIcon className="text-7xl text-primary-light" />, txt1: "Inside Research", txt2: "(AI-powered research tool)", slug: "/user/chat/inside" },
]

function Index() {
  const [source, setSource] = useState('')
  const [homevideo, setHomevideo] = useState(false)

  const videoTag = useRef()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cookies = new Cookies()
  const [data, setData] = useState({})
  const [open, setOpen] = useState(false)
  const [series, setSeries] = useState([])
  const [topics, setTopics] = useState([])
  const [newItems, setNewItems] = useState([])
  const [duration, setDuration] = useState({})
  const [docsFilms, setDocsFilms] = useState([])
  const [moreTopics, setMoreTopics] = useState([])
  const [controls, setControls] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const user = useSelector(state => state.AuthSlice)
  const userplan = user?.currentplan?.plankey;
  const [latestSeries, setLatestSeries] = useState({})
  const [isWatchedTab, setIsWatchedTab] = useState(false)
  const { msg } = useSelector(state => state.MessageSlice)
  const [isWatchingTab, setIsWatchingTab] = useState(true)
  const [translateOpen, setTranslateOpen] = useState(false)
  const { role } = useSelector(state => state.AuthSlice)
  const { data: videos } = useSelector(state => state.HomeVideoSlice)

  const leadingZeroFormatter = new Intl.NumberFormat(undefined, {
    minimumIntegerDigits: 2,
  })

  const handleClose = () => {
    setOpen(false);
  };

  const handlePlay = () => {
    videoTag?.current?.play();
    setControls(!controls);
  };

  const latestUpdate = () => {
    axios(`${BASEURL}/user/latest/item`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setData(res.data?.data)
        setDuration(formatDuration(res.data?.data?.latest?.duration))
        setSeries(res.data?.data?.series)
        setLatestSeries(res?.data?.data?.latestSeries)
        setTopics(res?.data?.data?.topics)
        setDocsFilms(res?.data?.data?.docsfilms)
        setNewItems(res?.data?.data?.docsfilms)
        setMoreTopics(res?.data?.data?.more_topics)
      }
      setIsLoading(true)
    }).catch((err) => console.log(err));
  }
  useEffect(() => {
    if (msg) {
      toast.success(msg);
      dispatch(addMessage({}))
    }
    latestUpdate()
    dispatch({ type: GET_HOME_VIDEOS, payload: '' })
  }, [])

  return (
    <div id="User-Index">
      <Toaster />
      <ContactMailModal handleClose={handleClose} open={open} />
      {isLoading ?
        <section className="position-relative py-0 video-banner">
          <div className="position-relative cover-image cover-overlay">
            {data?.latest?.preview ?
              <video
                src={data?.latest?.preview}
                autoPlay={true}
                style={{ height: '500px !important' }}
                width="100%"
                loop
                muted
                className="object-fit-cover"
              ></video> :
              <img className="h-100 w-100 object-fit-cover" src={data?.latest?.banner ?? defaultbanner} alt="cover-img" style={{ minHeight: '300px', maxHeight: "350px" }} />
            }
          </div>
          <Container className="index-container position-absolute py-5 z-1 top-0 bottom-0 d-flex align-items-center">
            <div className="content text-white w-full">
              <Row>
                <Col md={12}>
                  <h1 className="lead-title">{data?.latest?.title}</h1>
                </Col>
                <Col md={7}>
                  <Fragment>
                    <div className="addition-details mb-3">
                      <Stack direction="row" spacing={1}>
                        {/* <span>Episode</span> */}
                        <span>
                          {(duration?.hrs || duration?.hrs === 0) &&
                            <span>{`${leadingZeroFormatter.format(duration?.hrs)} Hr : `}</span>
                          }
                          {(duration?.mins || duration?.mins === 0) &&
                            <span>{`${leadingZeroFormatter.format(duration?.mins)} Min : `}</span>
                          }
                          {(duration?.sec || duration?.sec === 0) &&
                            <span>{`${leadingZeroFormatter.format(duration?.sec)} Sec`}</span>
                          }
                          {data?.latest?.authorinfo?.name &&
                            <div className="lead-sub-title author">
                              <span><b>Author :</b> {data?.latest?.authorinfo?.name}</span>
                            </div>
                          }
                        </span>
                      </Stack>
                    </div>
                    {data?.latest?.subtitle &&
                      <p className="lead-para"><span className="f-letter">{data?.latest?.subtitle}</span></p>
                    }
                    <div>
                      <a className="border-btn text-uppercase" href={`${role === 'user' ? '/user' : '/admin'}/video/player/${data?.latest?.type}/${data?.latest?._id}`}
                        onClick={(e) => {
                          if (!user?.currentplan || !cookies.get('auth')) {
                            e.preventDefault();
                            dispatch(openModal(true));
                          } else if (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual') {
                            e.preventDefault();
                            dispatch(openModal(true));
                          } else {
                            navigate(`${role === 'user' ? '/user' : '/admin'}/video/player/${data?.latest?.type}/${data?.latest?._id}`)
                          }
                        }}
                      >Watch Now</a>
                    </div>
                  </Fragment>
                </Col>
              </Row>
            </div>
          </Container>
        </section> :
        <BannerSkeleton />
      }
      <section className="py-14 bg-[#e9ecef]">
        <Container>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6} className="d-flex justify-content-between flex-column">
              <div className="mb-3">
                <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3 normal-case" onClick={() => { setTranslateOpen(true) }}>Farsi Translation</Button>
              </div>
              <Typography variant="h3" className="text-4xl ff-jost font-medium mb-3">فَبَشِّرْ عِبَادِ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ ۚ أُولَـٰئِكَ الَّذِينَ هَدَاهُمُ اللَّهُ ۖ وَأُولَـٰئِكَ هُمْ أُولُو الْأَلْبَابِ</Typography>
              <Typography variant="h4" className="text-4xl ff-jost font-small mb-4" style={{ fontSize: '24px', fontWeight: '400' }}>So give good tidings to My servants who listen to speech and follow the best of it. Those are the ones Allah has guided, and those are people of understanding.</Typography>

              <div>
                <p className="mb-3">Welcome to our platform, guided by this Quranic principle. For the first time ever, we offer top-tier content from Muslim scholars, which can be converted to 80 languages of your choice, plus access to free AI-powered research tools (based on ChatGTP platform) at your fingertips.</p>
                <p className="mb-3"><span className="font-medium">Important note: </span>
                  Imam Ali Knowledge Foundation, the owner of this platform, does not endorse or reject the content or the viewpoints of any of the authors, be it religious, political, or otherwise. Although this platform is founded purely as a scientific base and holds no political or religious agenda, it is possible that some authors might have integrated subtle political opinions within their discourse. this platform is regularly adding to it's content from different authors and scholars. To understand the functionalities of this website we urge you to follow our guidelines upon login and watch our one minutes Demo video on this page.</p>
                <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3" LinkComponent={Link} to="/membership" ><RocketLaunchIcon className="me-2" /> Get Started for Free</Button>
                {/* <Button className="primary-blue-btn ff-lato px-md-1 px-lg-3" onClick={handleShow}><ContactMailIcon className="me-2" /> contact us</Button> */}
              </div>

            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h3" className="text-4xl ff-jost font-medium mb-4">Watch our Demo</Typography>
              <div className="position-relative mt-3 mt-md-0">
                <Button variant="contained" className={`video-play-button position-absolute top-50 start-50 translate-middle ${controls === true ? 'd-none' : 'd-flex'}`} onClick={handlePlay}><PlayArrowIcon /></Button>
                <video loop controls={controls} preload="auto" width="100%" height="100%" style={{ objectFit: 'cover', height: 'inherit' }} className="shadow-lg rounded" ref={videoTag}>
                  <source src="https://storage.googleapis.com/wisdom-frontend-bucket/demo-video.mp4" type="video/mp4" />
                </video>
              </div>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <Grid item xs={12} className="text-center mb-3">
            <Typography variant="h2" className="text-center text-4xl ff-jost font-medium">Snippets for soul recharging</Typography>
            <img src={imgIcon} className="my-6" alt="img" />
          </Grid>
          <Grid container spacing={2}>
            {videos?.map((item) => (
              <Grid item xs={12} sm={6} md={3} className="text-center" key={item._id}>
                <Card
                  sx={{ boxShadow: 6 }} className="transition-custom bottom-link-card w-full max-w-[220px] mx-auto hover:scale-[1.03] rounded-lg h-full max-h-[350px]">
                  <Box className="p-[0px] position-relative h-full" onClick={() => {
                    setSource(item.video);
                    setHomevideo(true)
                  }}>
                    <Button variant="contained" className={`video-play-button position-absolute top-50 start-50 translate-middle`}><PlayArrowIcon /></Button>
                    <img src={item?.thumbnail ? item?.thumbnail : ThumbImag} alt="Thumb" width="300px" className="w-full h-full object-cover" />
                  </Box>
                </Card>
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>

      <section className="bg-blue-100 py-14 text-white">
        <Container>
          <Grid container spacing={2}>
            {bottomLinks?.map((item, i) => (
              <Grid item xs={12} sm={6} md={3} className="text-center" key={`item-${i}`}>
                <Card component={Link} to={item?.slug}
                  onClick={(e) => {
                    if (cookies.get('auth') && user?.currentplan) {
                      navigate(item?.slug)
                    } else {
                      e.preventDefault();
                      dispatch(openModal(true));
                    }
                  }}
                  sx={{ boxShadow: 6 }} className="transition-custom bottom-link-card w-full max-w-[220px] mx-auto hover:scale-[1.03]">
                  <Box className="p-[16px]">
                    <Box className="transition-custom">{item?.icon}</Box>
                    <Box className="mt-[12px]">
                      <span className="block font-medium text-sm">{item.txt2}</span>
                      <span className="block font-semibold ff-jost text-lg">{item.txt1}</span>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>

      <section className="py-5" id="ContinueWathing">
        {
          isLoading === true &&
          <Fragment>
            <div>
              <Container className="flex flex-wrap mb-3">
                <Stack direction="row" spacing={{ sm: 2 }} className="grow flex-wrap">
                  <h3 className="lead-title me-[8px]" style={{ color: '#000' }}>Continue watching</h3>
                  <Box className="flex gap-2">
                    <Button className={`home-tab text-nowrap ${isWatchingTab === true ? 'active' : ''}`} onClick={() => { setIsWatchingTab(true); setIsWatchedTab(false); }}>continue watching</Button>
                    <Button className={`home-tab text-nowrap ${isWatchedTab === true ? 'active' : ''}`} onClick={() => { setIsWatchedTab(true); setIsWatchingTab(false) }}>Watch again</Button>
                  </Box>
                </Stack>
                <a className="capitalize text-nowrap" href={`/user/playlists/watch-history`}>view all watch history <ArrowForwardIosIcon /></a>
              </Container>
              {isWatchingTab === true && <ContinuWatching />}
              {isWatchedTab === true && <ContinueWatched />}
            </div>
            {latestSeries.episods.length > 0 && <LatestSeries latestSeries={latestSeries} />}
            {series.length > 0 && <SeriesItems series={series} />}
            {docsFilms.length > 0 && <NewItems docsFilms={newItems} />}
            {topics.length > 0 && <TopicItems topics={topics} />}
            {docsFilms.length > 0 && <DocsFilms docsFilms={docsFilms} />}
          </Fragment>
        }
      </section>
      <Scholars />
      <Playlists />
      <Recommended />
      {moreTopics.length > 0 && <MoreTopics moreTopics={moreTopics} />}

      <Dialog open={translateOpen} >
        <DialogContent>
          <p className='mb-3'>به پلتفرم «حکمت مسلمان» که بر اساس اصل قرآنی فوق ایجاد شده است خوش امدید.</p>
          <p className='mb-3'>
            برای اولین بار، ما محتواهای کلامی ، فلسفی، عرفانی و تاریخی و نظریه پردازی های متنوعی از علمای مسلمان را عرضه میکنیم که میتوانید آن متون را بصورت برخط به ۸۰ زبان دلخواه خود تبدیل کنید. علاوه بر اینها دسترسی به ابزارهای پژوهشی مبتنی بر هوش مصنوعی (بر اساس پلتفرم ChatGTP) بدون هزینه اضافی در اختیار اعضاء قرار خواهد گرفت.
          </p>
          <p className=''>
            توجه مهم:«بنیاد علمی امام علی»، مالک این پلتفرم، محتوا یا دیدگاههای هیچ یک از نویسندگان را تایید یا رد نمیکند، چه مذهبی، چه سیاسی و یا غیره. اگرچه این پلتفرم صرفاً به عنوان یک پایگاه علمی بنا شده و هیچ دستور کار سیاسی ندارد، امکان دارد برخی نویسندگان در حین صحبت نظرات سیاسی خود را در محتوای صحبت خود بیان نمایند. این پلتفرم به طور مستمر و روزانه در حال افزایش محتواهای متنوعی از دیدگاههای متنوع از نویسندگان و علمای مختلف میباشد.</p>
          <p className='mb-3'>برای درک عملکرد این وبسایت، ما از شما میخواهیم که پس از ورود، دستورالعملی که عرضه میشود را دقیقا مطالعه و دنبال کنید و ویدیوی یک دقیقه ای نمایشی ما را در این صفحه تماشا کنید.</p>
        </DialogContent>
        <DialogActions>
          <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3" onClick={() => { setTranslateOpen(false) }}>OK</Button>
        </DialogActions>
      </Dialog>

      <HomeVideoModal
        handleClose={() => { setHomevideo(false) }}
        open={homevideo}
        source={source}
        setSource={setSource}
      />
    </div>
  )
}

export default Index;