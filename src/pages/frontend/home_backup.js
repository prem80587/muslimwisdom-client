import { Box, Card, Container, Grid, Typography, Button, DialogActions, DialogContent, Dialog } from '@mui/material';
import TroubleshootRoundedIcon from '@mui/icons-material/TroubleshootRounded';
import ContactMailModal from '../../components/common/ContactMailModal'
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
// import { VideoSkeleton } from '../../components/frontend/Skeleton';
import React, { Fragment, useEffect, useState, useRef } from 'react';
import HomeVideoModal from '../../components/common/HomeVideoModal';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import ThumbImag from '../../assets/images/Shahid-Motahhari-4.jpg'
// import ContactMailIcon from '@mui/icons-material/ContactMail';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { HomePageReq } from '../../redux/slices/HomePageSlice';
import { GET_HOME_VIDEOS } from '../../redux/saga/sagaConst';
import TranslateIcon from '@mui/icons-material/Translate';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { openModal } from '../../redux/slices/ModalSlice';
import { Link, useNavigate } from 'react-router-dom';
import { BASEURL } from '../../utils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { Cookies } from 'react-cookie';
import { Nav } from 'react-bootstrap';
// import moment from 'moment';
import axios from 'axios';


const bottomLinks = [
    { icon: <DocumentScannerIcon className="text-7xl text-primary-light" />, txt1: "Doc Reader", txt2: "(AI-powered tool)", slug: "/user/chat/scrapping" },
    { icon: <ArticleRoundedIcon className="text-7xl text-primary-light" />, txt1: "Article", txt2: "(AI-assisted article writing)", slug: "/user/chat/articles" },
    { icon: <TroubleshootRoundedIcon className="text-7xl text-primary-light" />, txt1: "WisdomGpt ", txt2: "(Chatgpt functionalities)", slug: "/user/chat/outside" },
    { icon: <TroubleshootRoundedIcon className="text-7xl text-primary-light" />, txt1: "Inside Research", txt2: "(AI-powered research tool)", slug: "/" },
]

function Home() {
    const videoTag = useRef()
    const cookie = new Cookies();
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const [source, setSource] = useState('')
    const isLogin = Boolean(cookie.get('auth'))
    const [articles, setArticles] = useState([])
    const [controls, setControls] = useState(false)
    const [homevideo, setHomevideo] = useState(false)
    const [translateOpen, setTranslateOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(true);
    const images = require.context('../../assets/images/home', true);
    const imageList1 = require.context('../../assets/images/islamic/other', true);
    const { data: videos } = useSelector(state => state.HomeVideoSlice)
    // const imageList = images.keys().map(image => images(image));

    const learingSec = [1, 2, 3]
    const spaceSec = [
        { h3: 'Shahadah', p: '(Faith)' },
        { h3: 'Salah', p: '(Prayer)' },
        { h3: 'Sawm', p: '(Fasting )' },
        { h3: 'Zakat', p: '(Almsgiving)' },
        { h3: 'Hajj', p: '(Pilgrimage)' },
    ]
    const interactivitySec = [
        { key: 6, h3: 'Fajr', p: '06:48 am' },
        { key: 7, h3: 'Sunrise', p: '08:22 am' },
        { key: 8, h3: 'Dhuhr', p: '12:53 am' },
        { key: 9, h3: 'Asr', p: '15:37 am' },
        { key: 10, h3: 'Maghrib', p: '17:23 am' },
        { key: 11, h3: 'Isha’a', p: '18:57 am' },
    ]

    const HomeArticles = () => {
        setIsLoading(true)
        axios.get(`${BASEURL}/home/articles`).then((res) => {
            if (res?.data?.success === true) {
                setArticles(res.data?.data)
            }
            setIsLoading(false)
        }).catch((err) => setIsLoading(false));
    }

    const handleClose = () => {
        setOpen(false);
    };

    const handleCloseVideo = () => {
        setHomevideo(false);
    };

    const handlePlay = () => {
        videoTag?.current?.play();
        setControls(!controls);
    };

    useEffect(() => {
        dispatch({ type: GET_HOME_VIDEOS, payload: '' })
        dispatch(HomePageReq())
        isLogin === true && navigate('/user');
        HomeArticles();

        // eslint-disable-next-line
    }, [])

    return (
        <Fragment>
            <ContactMailModal handleClose={handleClose} open={open} />
            <HomeVideoModal handleClose={handleCloseVideo} open={homevideo} source={source} setSource={setSource} />
            {/* <section className="baner-sec">
        <Box>
          <Grid container>
            {imageList && imageList.map((item, index) => (
              <Grid item xs={2} key={index}>
                <div className="link-img-wrapper overflow-hidden cursor-pointer">
                  <img src={item} alt="img" width="100%" />
                </div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </section> */}

            <section className="py-14" style={{ background: '#e9ecef' }}>
                <Container>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6} className="d-flex justify-content-center flex-column">
                            <Typography variant="h3" className="text-4xl ff-jost font-medium mb-3">فَبَشِّرْ عِبَادِ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُ ۚ أُولَـٰئِكَ الَّذِينَ هَدَاهُمُ اللَّهُ ۖ وَأُولَـٰئِكَ هُمْ أُولُو الْأَلْبَابِ</Typography>
                            <Typography variant="h4" className="text-4xl ff-jost font-small mb-4" style={{ fontSize: '24px', fontWeight: '400' }}>So give good tidings to My servants who listen to speech and follow the best of it. Those are the ones Allah has guided, and those are people of understanding.</Typography>
                            <div>
                                <p className="mb-3">Welcome to our platform, guided by this Quranic principle. For the first time ever, we offer top-tier content from Muslim scholars, which can be converted to 80 languages of your choice, plus access to free AI-powered research tools (based on ChatGTP platform) at your fingertips.</p>
                                <p className="mb-3"><span className="font-medium">Important note: </span>
                                    Imam Ali Knowledge Foundation, the owner of this platform, does not endorse or reject the content or the viewpoints of any of the authors, be it religious, political, or otherwise. Although this platform is founded purely as a scientific base and holds no political or religious agenda, it is possible that some authors might have integrated subtle political opinions within their discourse. this platform is regularly adding to it's content from different authors and scholars. To understand the functionalities of this website we urge you to follow our guidelines upon login and watch our one minutes Demo video on this page.</p>
                                <div className="d-flex">
                                    <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3" LinkComponent={Link} to="/membership" ><RocketLaunchIcon className="me-2" /> Get Started for Free</Button>
                                    <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3 normal-case" onClick={() => { setTranslateOpen(true) }}><TranslateIcon className='me-2' />Farsi Translation</Button>
                                </div>
                                {/* <Button className="primary-blue-btn ff-lato me-2 px-md-1 px-lg-3" onClick={handleShow}><ContactMailIcon className="me-2" /> contact us</Button> */}
                            </div>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <div className="position-relative mt-3 mt-md-0">
                                <Typography variant="h3" className="text-4xl ff-jost font-medium mb-4">Demo Video</Typography>
                                <Button variant="contained" className={`video-play-button position-absolute top-50 start-50 translate-middle ${controls === true ? 'd-none' : 'd-flex'}`} onClick={handlePlay}><PlayArrowIcon /></Button>
                                <video loop controls={controls} preload="auto" width="100%" height="100%" style={{ objectFit: 'cover' }} className='rounded shadow-lg' ref={videoTag}>
                                    <source src="https://storage.googleapis.com/wisdom-storage-image/Marketing%20Clip-Final%20Version-Antoni-23_3_2024.mp4" type="video/mp4" />
                                </video>
                            </div>
                        </Grid>
                    </Grid>
                </Container>
            </section>

            <section className="py-14">
                <Container>
                    <Grid item xs={12} className="text-center mb-3">
                        <Typography variant="h2" className="text-center text-4xl ff-jost font-medium">Journey into the Heart of Islamic Wisdom</Typography>
                        <img src={imageList1('./ddh.png')} className="my-6" alt="img" />
                    </Grid>
                    <Grid container spacing={2}>
                        {videos?.map((item) => (
                            <Grid item xs={12} sm={6} md={3} className="text-center" key={item._id}>
                                <Card
                                    sx={{ boxShadow: 6 }} className="transition-custom bottom-link-card w-full max-w-[220px] mx-auto hover:scale-[1.03] rounded-lg">
                                    <Box className="p-[0px] position-relative" onClick={() => {
                                        setSource(item.video);
                                        setHomevideo(true)
                                    }}>
                                        <Button variant="contained" className={`video-play-button position-absolute top-50 start-50 translate-middle`}><PlayArrowIcon /></Button>
                                        <img src={item?.thumbnail ? item?.thumbnail : ThumbImag} alt="Thumb" width="300px" />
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
                                        e.preventDefault();
                                        dispatch(openModal(true));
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

            <section className="bg-blue-100 gradient-bg py-14 text-white">
                <Container>
                    <Grid container spacing={2}>
                        <Grid item xs={12} className="text-center">
                            <Typography variant="h2" className="text-center text-4xl ff-jost font-medium">Journey into the Heart of Islamic Wisdom</Typography>
                            <img src={imageList1('./ddh.png')} className="my-6" alt="img" />
                        </Grid>
                        <Grid item sm={6}>
                            <Box className="mb-[16px]">
                                {/* <h6>Embrace Islamic Heritage:</h6> */}
                                <Typography variant="body1">Embrace the timeless teachings and rich traditions of Islam, deeply anchored in the Arabic and Persian cultures, as you explore the depths of our faith.</Typography>
                            </Box>
                            <Box className="mb-[16px]">
                                {/* <h6>Diverse Islamic Perspectives:</h6> */}
                                <Typography variant="body1">Unlock the beauty of Islamic thought through Muslim Wisdom, which serves as your portal to the diverse landscapes of Islamic perspectives, enhancing your personal understanding of the faith.</Typography>
                            </Box>
                            <Box className="mb-[16px]">
                                {/* <h6>Personal Engagement with Teachings:</h6> */}
                                <Typography variant="body1">Forge a personal and profound connection with Islam’s teachings. Our platform connects you with scholars to deepen your quest for knowledge, allowing you to explore questions and gain further insight.</Typography>
                            </Box>
                            <Box className="mb-[16px]">
                                <Typography variant="body1">Muslim Wisdom bridges the traditional and the modern, emphasizing the significance of understanding Islam within the context of our times, fostering a dynamic and living faith.</Typography>
                            </Box>
                        </Grid>
                        <Grid item sm={6} className="">
                            <Box className="mb-[16px]">
                                <Typography variant="body1" component="h6">Guided by the wisdom of the Quran, the Almighty has proclaimed:</Typography>
                                <Nav className="flex-column">
                                    <Nav.Item>* "فَبَشِّرۡ عِبَادِ ۞ ٱلَّذِینَ یَسۡتَمِعُونَ ٱلۡقَوۡلَ فَیَتَّبِعُونَ أَحۡسَنَهُ" "So give good news to My servants. who listen to the word [of Allah] and follow the best [interpretation] of it." [Quran, al-Zumur, 17-18]</Nav.Item>
                                    <Nav.Item>* "وَنَفْسٍ وَمَا سَوَّاهَا فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا" "And the soul and Him Who made it perfect, Then He inspired it to understand what is right and wrong for it." [Quran, al-Shams: 7 -8]</Nav.Item>
                                    <Nav.Item>* Let these verses be a compass on your journey, inspiring your pursuit of knowledge and understanding.</Nav.Item>
                                </Nav>
                            </Box>
                            <Box className="mb-[16px]">
                                <Typography variant="body1" component="h6">Your Insights Matter:</Typography>
                                <Typography variant="body1">Contribute to Muslim Wisdom with your articles and insights, and be part of a collective journey to a deeper comprehension of Islam.</Typography>
                            </Box>
                            <Box className="mb-[16px]">
                                {/* <h6>Journey of Discovery:</h6> */}
                                <Typography variant="body1">Embark on this path of discovery and growth with us, as we welcome you to Muslim Wisdom.</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </section>



            {/*<section className="py-14">
        <Container>
          <Grid container>
            <Grid item xs={12} className="text-center">
              <Typography variant="h2" className="text-center text-4xl ff-jost font-medium">Use of AI to suggest learning path.</Typography>
              <img src={imageList1('./ddh.png')} className="my-6" alt="img" />
            </Grid>
          </Grid>
          <Grid container spacing={4}>
            {learingSec.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item}>
                <div className="img-box-wrapper">
                  <div>
                    <img src={imageList1(`./img-${item}.jpg`)} alt="img" />
                  </div>
                  <div className="p-[16px]">
                    <Typography variant="h2" className="text-2xl">How to Teach Kids Ramadan Isn&apos;t about Food</Typography>
                    <p>Moveth the seed you waters is replenish light one meat. Under divide image likeness their may, form Earth evening </p>
                  </div>
                </div>
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>

      <section className="sec-1">
        <Box className="relative py-14">
          <Box className="overlay-item" />
          <Container className="relative z-10">
            <Box>
              <Typography variant="h2" className="text-center text-4xl ff-jost font-medium text-white">Modern Islamic perspective alongside the traditional.</Typography>
            </Box>
            <Grid container spacing={2} className="mt-[20px]">
              {spaceSec.map((item, index) => (
                <Grid item xs={12} sm={6} md={2} className="text-center mx-auto" key={index + 1}>
                  <div className="icon-img">
                    <img src={imageList1(`./isalam-icon-${index + 1}.png`)} alt="img" />
                  </div>
                  <div className="text-white">
                    <h3>{item.h3}</h3>
                    <p>{item.p}</p>
                  </div>
                </Grid>
              ))
              }
            </Grid>
          </Container>
        </Box>
      </section>

      <section className="bg-white py-14">
        <Container>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="h2" className="text-4xl ff-jost font-medium">Welcome to Ihsan</Typography>
                <img src={imageList1('./ddl.png')} className="my-6" alt="img" />
              </Box>
              <p>Namaz is broadcast the jaguar far darn dukooka burra before thus and before ipsum dolor sit amet, consectetur adipisicing elit sed eiusmod tempor ncid parrot withdrew less a darn overheard foolish ran forwards.</p>

              <p className="mt-3">Labore et dolore magna aliqua enim ad minim veniam quis nostrud exerc eitation nisi ut aliquip ex ea consequat duis aute irure doly reprehenderit.</p>
              <p>Consectetur adipisicing elit sed eiusmod tempor ncid parrot withdrew less a darn overheard foolish ran forwards. Labore et dolore magna aliqua enim ad minim veniam quis nostrud exerc eitation nisi ut aliquip ex ea consequat duis aute irure doly reprehenderit.</p>
            </Grid>
            <Grid item xs={12} md={6}>
              <img src={imageList1('./img-5.jpg')} width="100%" className="box-wide-shadow" alt="img" />
            </Grid>
          </Grid>
        </Container>
      </section>

      <section className="section-space">
        <Box className="relative py-14">
          <Box className="overlay-item" />
          <Container className="relative z-10">
            <div className="text-center">
              <h2 className="text-white">Modern Islamic interactivity</h2>
              <img src={imageList1('./ddh.png')} className="my-4" alt="img" />
            </div>
            <Grid container>
              {interactivitySec.map((item) => (
                <Grid item xs={10} md={2} className="mx-auto" key={item.key}>
                  <div className="icon-box">
                    <div className="icon-img">
                      <img src={imageList1(`./isalam-icon-${item.key}.png`)} alt="img" />
                    </div>
                    <div className="text-white">
                      <h3>{item.h3}</h3>
                      <p>{item.p}</p>
                    </div>
                  </div>
                </Grid>
              ))
              }
            </Grid>
          </Container>
        </Box>
      </section>

      <section className="bg-white py-14">
        <Container>
          <Grid container className="items-center" spacing={2}>
            <Grid item xs={12} className="text-center">
              <h2 className="text-secondary-main">Latest News</h2>
              <img src={imageList1('./ddh.png')} className="my-6" alt="img" />
            </Grid>
            {(isLoading === false || articles.length > 0) ?
              articles.map((item) => (
                <Grid item xs={12} md={3} key={item}>
                  <Card className="rounded-none" sx={{ boxShadow: 10 }}>
                    <Link to={`/single-blog/${item.slug}`} className="w-full">
                      <CardMedia
                        component="img"
                        className="h-[150px]"
                        src={item.thumbnail ?? imageList1('./blog-5-1-580x420.jpg')}
                      />
                    </Link>
                    <CardContent>
                      {item.createdAt &&
                        <span>{moment(item?.createdAt).format("MMM DD, YYYY")}</span>}
                      <Link to={`/single-blog/${item.slug}`} className="w-full">
                        <Typography variant="h5" className="text-2xl font-medium text-primary-light hover:text-primary-main">{item?.title}</Typography>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              )) :
              <Fragment>
                {new Array(4).fill(1).map((_, i) => (
                  <Grid item xs={12} sm={6} md={3} key={`item-${i}`}>
                    <VideoSkeleton />
                  </Grid>
                ))
                }
              </Fragment>
            }
            <Grid item xs={12} className="text-center">
              <Link to="/blog" className="primary-btn mt-3">Show More News</Link>
            </Grid>
          </Grid>
        </Container>
          </section>*/}

            <Dialog
                open={translateOpen}
            >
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
        </Fragment >
    )
}

export default Home;