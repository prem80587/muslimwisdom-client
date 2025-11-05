import { BASEURL, languages, headers, checktoken, isUserLogin } from '../../utils/helper';
import { Dialog, DialogActions, DialogContent, IconButton, Button as MuiButton } from "@mui/material"
import { BannerSkeleton, VideoSkeleton } from '../../components/frontend/Skeleton';
import Media, { Media1, TopBanner } from '../../components/frontend/Media';
import VideoPlayer from '../../components/frontend/Popup/VideoPlayer';
import { Container, Row, Col, Stack, Button } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TextLoader from '../../components/common/TextLoader';
import TranslateIcon from '@mui/icons-material/Translate';
import Toaster from '../../components/common/Toaster';
import { useEffect, useState, Fragment } from 'react';
import Select from "react-dropdown-select";
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axios from 'axios';
import { icons } from '../../assets/js/icons';

const SingleEpisode = () => {
  const navigate = useNavigate()
  const { episodeslug } = useParams()
  const [data, setData] = useState([])
  const [chat, setChat] = useState([])
  const [video, setVideo] = useState('')
  const [show, setShow] = useState(false)
  const urlRegex = />(https?:\/\/[^\s]+)</g
  const [content, setContent] = useState('')
  const [dialog, setDialog] = useState(false)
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

  const EpisodeItem = () => {
    axios.get(`${BASEURL}/episodes/${episodeslug}`)
      .then((res) => {
        setData(res.data?.data);
        setVideo(res.data?.data?.video?.preview)
        setContent(res.data?.data?.video?.description)
        setIsLoading(true)
      })
      .catch((err) => {
        console.log(err)
      });
  }

  useEffect(() => {
    const userplan = user?.currentplan?.plankey;
    if (!user?.currentplan) {
      navigate('/series')
    } else if ((userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual')) {
      EpisodeItem()
    } else if ((userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
      EpisodeItem()
    } else if ((userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
      navigate('/series')
    } else {
      navigate('/series')
    }

    //eslint-disable-next-line
  }, [navigate])

  return (
    <div id="SingleEpisode">
      <Toaster />
      {spinner === true && <TextLoader />}
      <section className="main-sec position-relative py-3">
        {isLoading ?
          <TopBanner
            isVideo={video?.video}
            banner={data?.video?.banner}
            userLogin={isUserLogin}
            leadTitle={data?.video?.title}
            episodeNo={data?.video?.episode}
            duration={data?.video?.duration}
            author={data?.video?.author?.name}
            seasonNo={data?.video?.season?.title}
            leadSubTitle={`Series: ${data?.video?.series?.title}`}
            SubTitle={data?.video?.subtitle}
            fullSeries={`/seriesitem/${data?.video?.series?.slug}`}
            prevFunc={data?.video?.preview ? () => setShow(true) : false}
            bottomBtns={[(data?.video?.video === "true") && { type: "link", slug: `${(role === 'superadmin' || role === 'admin') ? '/admin' : '/user'}/video/player/${data?.video?.type}/${data?.video?._id}`, text: "watch now" }, (data?.video?.preview && isUserLogin) && { type: "button", function: () => setShow(true), text: "preview" }]}
          />
          : <BannerSkeleton />
        }
      </section>

      {isUserLogin &&
        <section className="pt-5">
          <Container>
            <Stack direction="horizontal" gap={4}>
              <Fragment>
                {isTranslate === true ?
                  <Button className="btn-thm-1" onClick={() => {
                    handleStopStream(); setIsTranslate(false); setChat([]); EpisodeItem()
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
                    navigate(`/watch/critique/${data?.video?._id}`)
                  }} variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Watch critiques</MuiButton> :
                  <MuiButton
                    onClick={() => { setDialog({ open: true, msg: "This episode has no critique yet" }) }}
                    variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Watch critiques</MuiButton>
                }
                {data?.tags ?
                  <MuiButton onClick={() => navigate(`/quaran/search/${data?.video?._id}`)} variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Quaran Research <span className='tag-text ms-2'>Beta</span></MuiButton> :
                  <MuiButton
                    onClick={() => { setDialog({ open: true, msg: "This episode has no Quaran Research yet" }) }}
                    variant="outlined" className="capitalize border-solid border-[2px] hover:border-[2px] hover:border-primary-main  border-primary-main text-primary-main">Quaran Research <span className='tag-text ms-2'>Beta</span></MuiButton>
                }
              </Fragment>
            </Stack>
          </Container>
        </section>
      }

      <section className="py-5">
        <Container>
          <Row>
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
          </Row>

          {(isLoading && data?.allepisodes > 0) &&
            <Row className="py-4">
              <Col sm={12}>
                <h2 className="primary-title">Next Episode</h2>
              </Col>
              <Col sm={12}>
                <Row className="py-4">
                  {data?.allepisodes?.map((item, index) => (
                    <Col key={index} md={3} className="mb-4">
                      <Media
                        slug={`/episodes/${item?.slug}`}
                        thumbnail={item?.thumbnail}
                        title={item?.title}
                        type={item?.type}
                      />
                    </Col>
                  ))
                  }
                </Row>
              </Col>
            </Row>
          }

          {(isLoading && data?.related.length > 0) &&
            <Row className="py-4">
              <Col sm={12}>
                <h2 className="primary-title">Other Episodes</h2>
              </Col>
              <Col sm={12}>
                <Row>
                  {isLoading ?
                    data?.related?.map((item, index) => item?._id !== data?.video?._id && (
                      <Col key={index} lg={3} md={6} className="mb-4">
                        <Media1
                          type={item?.type}
                          badge={false}
                          // userLogin={isUserLogin}
                          reactBtns={false}
                          title={item?.title}
                          author={item?.author}
                          slug={`/episodes/${item?.slug}`}
                          thumbnail={item?.thumbnail}
                          duration={item?.duration}
                          episode={item?.episode}
                        // addToPlaylistBtn={(e) => addToPlaylistBtn(e, item?.type, item?._id)}
                        // handleWatch={(e) => handleWatch(e, item?.type, item?._id)}
                        />
                      </Col>
                    )) :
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
                  <Col sm={12}>
                    {!isUserLogin &&
                      <div className="text-center pt-5">
                        <Link className="primary-btn me3" to="/signup">Sign up to watch</Link>
                      </div>
                    }
                  </Col>
                </Row>
              </Col>
            </Row>
          }
        </Container>
      </section>

      <VideoPlayer videoSrc={video} open={show} onClose={() => setShow(false)} />

      <Dialog
        open={dialog?.open}
        maxWidth="xs"
        fullWidth
      >
        <DialogActions className="border-b-[1px] border-border">
          <IconButton size="small" className="capitalize bg-primary-light hover:bg-primary-main text-white" onClick={() => setDialog({ open: false })}>{icons.MuiClose}</IconButton>
        </DialogActions>
        <DialogContent className="text-center font-semibold text-2xl">{dialog?.msg}</DialogContent>
      </Dialog>
    </div>
  )

}

export default SingleEpisode;