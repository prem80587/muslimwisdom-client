import { Card, Stack, Badge, Col, Button, Row } from 'react-bootstrap';
import SubscriptionsSharpIcon from '@mui/icons-material/SubscriptionsSharp';
import defaultVidThumb from '../../assets/images/pages/default-video.jpg';
import defaultAudThumb from '../../assets/images/pages/default-audio.jpg';
import { formatDuration, leadingZeroFormatter } from '../../utils/helper';
import defaultBanner from '../../assets/images/pages/default-banner.jpg';
import defaultDocThumb from '../../assets/images/pages/googledocs.jpeg';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { openModal } from '../../redux/slices/ModalSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Fragment, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import { Cookies } from 'react-cookie';
import {
  Avatar, Dialog, DialogActions, DialogContent,
  DialogTitle, Divider, IconButton, Container,
  Button as MuiButton, Tooltip, Typography,
} from '@mui/material';

function TopBanner({ banner, leadTitle, leadSubTitle, duration, author, userLogin = false, totalSeasons, totalEpisodes, seasonNo, episodeNo, leadPara, type = "video", fullSeries, prevFunc, bottomBtns = [], otherBtn, html, SubTitle }) {
  const urlRegex = />(https?:\/\/[^\s]+)</g
  const [open, setOpen] = useState(false)
  if (banner === "") {
    banner = defaultBanner
  }
  let min, sec;
  if (duration !== undefined && duration !== null && duration !== false) {
    if (duration > 59) {
      min = Math.floor(duration / 60)
      sec = Math.floor(duration % 60)
    } else {
      sec = duration
    }
  }

  return (
    <Fragment>
      <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
        <img src={banner ?? defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
      </div>
      <Container className="position-relative z-1 text-white h-100">
        <Row className="h-100 flex-column gap-2">
          <Col md={12}>
            <h1 className="lead-title">{leadTitle}</h1>
            {SubTitle && <h2 className="lead-sub-title">{SubTitle}</h2>}
          </Col>
          <Col md={8}>
            {leadSubTitle &&
              <div className="lead-sub-title">
                {leadSubTitle}
              </div>
            }
            {(totalSeasons || totalEpisodes || totalSeasons === 0 || totalEpisodes === 0) &&
              <div className="lead-sub-title">
                <span>{totalSeasons}</span> Seasons .
                <span> {totalEpisodes}</span> Episodes
              </div>
            }
            {author &&
              <div className="lead-sub-title author">
                <span><b>Author :</b> {author}</span>
              </div>
            }
          </Col>
          <Col>
            {(seasonNo || episodeNo) &&
              <div className="lead-para fs-4">
                Season : {seasonNo} Ep : {episodeNo}
                {duration &&
                  <div className="d-inline-block ms-5">
                    <span>{min ?? 0} mins</span>
                    <span> : {sec ?? 0} sec</span>
                  </div>
                }
              </div>
            }
            {leadPara &&
              <p className="lead-para font-medium normal-case">{leadPara}</p>
            }
            {leadTitle &&
              <span style={{ cursor: "pointer" }} onClick={() => setOpen(true)}>Read more..</span>
            }
          </Col>
          <Col md={8}>
            <Stack direction="horizontal" gap={3}>
              {(!userLogin) &&
                <Fragment>
                  {(type === "audio") &&
                    <Link className="primary-btn" to="/signup">{`Sign Up to Play`}</Link>
                  }
                  {(type === "doc") &&
                    <Link className="primary-btn" to="/signup">{`Sign Up to View doc`}</Link>
                  }
                </Fragment>
              }
              {bottomBtns.map((item, index) => {
                return (
                  <Fragment key={index}>
                    {item?.type === 'button' &&
                      <Button className="border-btn text-uppercase" onClick={item?.function}>{item.text}</Button>}
                    {item?.type === 'link' &&
                      <Fragment>
                        {!userLogin ?
                          <Link className="primary-btn" to={item.slug}>Login to Start Watching</Link> :
                          <Link className="border-btn text-uppercase" to={item.slug}>{item.text}</Link>
                        }
                      </Fragment>
                    }
                  </Fragment>
                )
              })}
              {otherBtn &&
                <Link className="border-btn text-uppercase" to={otherBtn.slug}>{otherBtn.text}</Link>
              }
            </Stack>
          </Col>
        </Row>
      </Container>
      {!userLogin &&
        <div className="preview-btn position-absolute z-1">
          <Stack gap={3}>
            {prevFunc &&
              <Button className="primary-btn ps-2 pe-3" onClick={prevFunc}>
                <PlayArrowIcon className="fs-3 me-2" />Preview
              </Button>
            }
            {fullSeries &&
              <Link to={fullSeries} className="primary-btn text-uppercase">
                <SubscriptionsSharpIcon className="me-2" />Full Series
              </Link>
            }
          </Stack>
        </div>
      }

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth={'sm'}
        fullWidth
      >
        <DialogTitle className="fw-bold">{leadTitle}</DialogTitle>
        <Divider style={{ borderColor: "black" }} />
        {leadPara &&
          <DialogContent>{leadPara}</DialogContent>
        }
        {html &&
          <DialogContent>
            <div className="paragraph" dangerouslySetInnerHTML={{ __html: html.replaceAll(urlRegex, '>Click Here</a><') }} />
          </DialogContent>
        }
        <DialogActions>
          <MuiButton variant="outlined" onClick={() => setOpen(false)}>Ok</MuiButton>
        </DialogActions>
      </Dialog>
    </Fragment>
  )
}

// ------------------------------ //

function Media({ thumbnail, badge = true, reactBtns = true, slug, title, duration = false, episodes = false, type, subtitle, episodeName = false, durationPos = 2 }) {
  const cookies = new Cookies();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.AuthSlice);
  const userplan = user?.currentplan?.plankey;

  if (thumbnail === "") {
    thumbnail = defaultVidThumb
  }
  let min, sec;
  if (duration !== undefined && duration !== null && duration !== false) {
    if (duration > 59) {
      min = Math.floor(duration / 60)
      sec = Math.floor(duration % 60)
    } else {
      sec = duration
    }
  }

  function disLiked(e) {
    e.preventDefault()
    type === "article" ?
      alert('Article Liked') :
      alert('Video Liked')
  }
  function liked(e) {
    e.preventDefault()
    type === "article" ?
      alert('Article Disiked :(') :
      alert('Video Disiked :(')
  }

  useMemo(() => {
    return true;
  }, [user])

  return (
    <Card as={Link} to={slug}
      onClick={(e) => {
        if (!user?.currentplan || !cookies.get('auth')) {
          e.preventDefault();
          dispatch(openModal(true));
        } else if (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual') {
          e.preventDefault();
          dispatch(openModal(true));
        } else {
          navigate(slug)
        }
      }}
      className="mx-auto customize-card h-100 shadow border-0 rounded-0">
      <Fragment>
        {(type === 'video' || type === 'series') &&
          <Card.Img variant="top" src={thumbnail ?? defaultVidThumb} className="rounded-0 vid-type" />
        }
        {type === 'audio' &&
          <Card.Img variant="top" src={thumbnail ?? defaultAudThumb} className="rounded-0" />
        }
        {(type === 'doc' || type === 'article') &&
          <Card.Img variant="top" src={thumbnail ?? defaultDocThumb} className="rounded-0" />
        }
      </Fragment>
      <Card.Body>
        <Stack gap={1}>
          <Stack direction="horizontal" className="votes" gap={2}>
            {badge &&
              <Badge bg="dark" className="text-uppercase rounded-0">{type}</Badge>
            }
            {episodeName &&
              <span className="me-auto">Episode {episodeName}</span>
            }
            {(duration && durationPos === 1) &&
              <div>
                <span>{min ?? 0} mins</span>
                <span> : {sec ?? 0} sec</span>
              </div>
            }
            {reactBtns &&
              <Fragment>
                <IconButton size="small" onClick={disLiked} className="ms-auto">
                  <ThumbUpOffAltIcon />
                </IconButton>
                <IconButton size="small" onClick={liked}>
                  <ThumbDownOffAltIcon />
                </IconButton>
              </Fragment>
            }
          </Stack>
          {title &&
            <div className="top-tile d-flex">
              <h6 className="title col">{title}</h6>
            </div>
          }
          {(episodes || episodes === 0) &&
            <div className="bottom-tile">
              <span>{episodes} Episodes</span>
            </div>
          }
          {(duration && durationPos === 2) &&
            <div className="bottom-tile">
              <span>{min ?? 0} mins</span>
              <span> : {sec ?? 0} sec</span>
            </div>
          }
          {subtitle &&
            <div className="bottom-tile">
              <span>{subtitle}</span>
            </div>
          }
        </Stack>
      </Card.Body>
    </Card>
  )
}

function Media1({
  thumbnail, badge = true,
  reactBtns = true, slug,
  title, duration,
  episode, type,
  subtitle, author,
  userLogin = false, totalEpisode,
  handleWatch,
  addToPlaylistBtn,
  watchText,
  customtype
}) {
  const cookies = new Cookies();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector(state => state.AuthSlice);
  const totalwords = useSelector(state => state.WordCountSlice);
  const userplan = user?.currentplan?.plankey;
  if (thumbnail === "") {
    thumbnail = defaultVidThumb
  }

  function disLiked(e) {
    e.preventDefault()
    type === "article" ?
      alert('Article Liked') :
      alert('Video Liked')
  }
  function liked(e) {
    e.preventDefault()
    type === "article" ?
      alert('Article Disiked :(') :
      alert('Video Disiked :(')
  }

  useMemo(() => {
    return true;
  }, [user])

  return (
    <Card className="mx-auto paper-card h-100 shadow-xl border-0 rounded-0">
      <Link to={slug}
        onClick={(e) => {
          if ((!user?.currentplan || !cookies.get('auth')) && customtype === 'video') {
            e.preventDefault();
            dispatch(openModal(true));
          } else if (customtype === 'video' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
            e.preventDefault();
            dispatch(openModal(true));
          } else {
            navigate(slug)
          }
        }}
      >
        {(type === 'video' || type === 'series') &&
          <Card.Img variant="top" src={thumbnail ?? defaultVidThumb} className="rounded-0 vid-type" />
        }
        {type === 'audio' &&
          <Card.Img variant="top" src={thumbnail ?? defaultAudThumb} className="rounded-0" />
        }
        {(type === 'doc' || type === 'article') &&
          <Card.Img variant="top" src={thumbnail ?? defaultDocThumb} className="rounded-0" />
        }
      </Link>
      <Card.Body className="shadow-xl">
        <Stack gap={1} className='h-100'>
          <Stack direction="horizontal" className="votes" gap={2}>
            {badge &&
              <Badge bg="dark" className="text-uppercase rounded-0">{type}</Badge>
            }
            {reactBtns &&
              <Fragment>
                <IconButton size="small" onClick={disLiked} className="ms-auto">
                  <ThumbUpOffAltIcon />
                </IconButton>
                <IconButton size="small" onClick={liked}>
                  <ThumbDownOffAltIcon />
                </IconButton>
              </Fragment>
            }
          </Stack>
          {title &&
            <div className="top-tile">
              <Link to={slug} className="w-100">
                <Tooltip title={title} placement="bottom-start" arrow>
                  <h6 className="title">{title}</h6>
                </Tooltip>
              </Link>
              {subtitle &&
                <p className="sub-title">{subtitle}</p>
              }
            </div>
          }
          {userLogin &&
            <div className="d-flex justify-content-between align-items-center mb-2">
              {watchText ?
                <Button
                  className="btn-thm-1 p-0"
                  onClick={handleWatch}
                >
                  <span><PlayArrowRoundedIcon /></span>
                  <span>{watchText}</span>
                </Button> :
                <Button
                  className="btn-thm-1 p-0"
                  onClick={handleWatch}
                >
                  <span><PlayArrowRoundedIcon /></span>
                  <span>Watch Now</span>
                </Button>
              }
              <Button
                className="btn-thm-1 p-0"
                onClick={addToPlaylistBtn}
              >
                <span className="me-0"><AddIcon /></span>
              </Button>
            </div>
          }
          <Stack direction="horizontal" className="votes col align-items-start" gap={2}>
            {(totalEpisode || totalEpisode === 0) &&
              <span className="me-auto">{totalEpisode} Episodes</span>
            }
            {episode &&
              <span className="me-auto">Episode {episode}</span>
            }
            {duration &&
              <div>
                {(formatDuration(duration).hrs || formatDuration(duration).hrs === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(duration).hrs)} Hr : </span>
                }
                {(formatDuration(duration).mins || formatDuration(duration).mins === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(duration).mins)} Min : </span>
                }
                {(formatDuration(duration).sec || formatDuration(duration).sec === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(duration).sec)} Sec</span>
                }
              </div>
            }
          </Stack>
          <div className="author-tile pt-3 d-flex gap-2">
            <Link to={`/author/${author?.slug}`}>
              <Avatar
                alt={author?.name}
                src={author?.image}
                sx={{ width: 35, height: 35 }}
              >{author?.name?.charAt(0).toUpperCase()}</Avatar>
            </Link>
            <div className="col overflow-hidden">
              <Link to={`/author/${author?.slug}`} className="w-100">
                <Typography variant="body1" component="h6">{author?.name}</Typography>
              </Link>
              <Typography variant="body2" sx={{ lineHeight: "1", fontSize: "12px" }}>Author</Typography>
            </div>
          </div>
        </Stack>
      </Card.Body>
    </Card>
  )
}



export { TopBanner, Media1 }
export default Media;