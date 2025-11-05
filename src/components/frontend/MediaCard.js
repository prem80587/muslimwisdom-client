import { Avatar, IconButton, Slider, Typography, Button as MuiButton } from '@mui/material';
import { formatDuration, isUserLogin, leadingZeroFormatter } from '../../utils/helper';
import PriorityHighRoundedIcon from '@mui/icons-material/PriorityHighRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';
import videoThumb from '../../assets/images/pages/default-video.jpg'
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import { Badge, Button, Card, Stack } from 'react-bootstrap';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import { openModal } from '../../redux/slices/ModalSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import { Cookies } from 'react-cookie';
import { Fragment } from 'react';

const disLiked = (e, type) => {
  e.preventDefault()
  type === "article" ?
    alert('Article Liked') :
    alert('Video Liked')
}
const liked = (e, type) => {
  e.preventDefault()
  type === "article" ?
    alert('Article Disiked :(') :
    alert('Video Disiked :(')
}

function SeriesCard({ data }) {

  return (
    <Card as={Link} to={`/seriesitem/${data?.slug}`} className="mx-auto customize-card h-100 shadow border-0 rounded-0">
      <Card.Img variant="top" src={data?.thumbnail ? data?.thumbnail : videoThumb} className="rounded-0 vid-type" />
      <Card.Body>
        <Stack gap={1}>
          <Stack direction="horizontal" className="votes" gap={2}>
            <Badge bg="dark" className="text-uppercase rounded-0">{data?.type}</Badge>
            <IconButton size="small" onClick={(e) => disLiked(e, data?.type)} className="ms-auto">
              <ThumbUpOffAltIcon />
            </IconButton>
            <IconButton size="small" onClick={(e) => liked(e, data?.type)}>
              <ThumbDownOffAltIcon />
            </IconButton>
          </Stack>

          <Stack className="top-tile align-items-baseline" gap={2} direction="horizontal">
            <div>
              <IconButton
                className="p-0"
                disableRipple
                onClick={(e) => e.preventDefault()}
              >
                <Avatar
                  alt={data?.authorinfo?.name}
                  src={data?.authorinfo?.image}
                  sx={{ width: 30, height: 30 }}
                >{data?.authorinfo?.name?.toUpperCase()?.charAt(0)}</Avatar>
              </IconButton>
            </div>
            <div className="col">
              <h6 className="title">{data?.title}</h6>
              <div className="d-flex">
                <span className="author-name flex-grow-1"><span className="fw-semibold">Author : </span>{data?.authorinfo?.name}</span>
                <span>{data?.totalEpisode} Episodes</span>
              </div>
            </div>
          </Stack>
        </Stack>
      </Card.Body>
    </Card>
  )
}

function VideoCard({ data, addToPlaylistFun, watchNowFun }) {

  return (
    <Card as={Link} to={`/videos/${data?.slug}`} className="mx-auto customize-card h-100 shadow border-0 rounded-0">
      <Card.Img variant="top" src={data?.thumbnail ?? videoThumb} className="rounded-0 vid-type" />
      <Card.Body>
        {isUserLogin &&
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Button className="btn-thm-1 p-0" onClick={watchNowFun}>
              <span className="me-2"><PlayArrowRoundedIcon /></span>
              {data?.type === "series" ?
                <span>Watch S{data?.seasoninfo} : E{data?.episode}</span> :
                <span>Watch Now</span>
              }
            </Button>
            <Button className="btn-thm-1 p-0" onClick={addToPlaylistFun}>
              <span className="me-0"><AddIcon /></span>
            </Button>
          </div>
        }
        <Stack gap={1}>
          <Stack direction="horizontal" className="votes" gap={2}>
            <Badge bg="dark" className="text-uppercase rounded-0">{data?.type}</Badge>
            <IconButton size="small" onClick={disLiked} className="ms-auto">
              <ThumbUpOffAltIcon />
            </IconButton>
            <IconButton size="small" onClick={liked}>
              <ThumbDownOffAltIcon />
            </IconButton>
          </Stack>
          <div className="top-tile">
            {data?.type === "series" ?
              <h6 className="title">{data?.seriesname}</h6> :
              <h6 className="title">{data?.title}</h6>
            }
          </div>
          <div className="bottom-tile">
            {data?.type === "series" ?
              <span>{data?.totalEpisodes} Episodes</span> :
              <Fragment>
                {(formatDuration(data?.duration).hrs || formatDuration(data?.duration).hrs === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(data?.duration).hrs)} Hr : </span>
                }
                {(formatDuration(data?.duration).mins || formatDuration(data?.duration).mins === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(data?.duration).mins)} Min : </span>
                }
                {(formatDuration(data?.duration).sec || formatDuration(data?.duration).sec === 0) &&
                  <span>{leadingZeroFormatter.format(formatDuration(data?.duration).sec)} Sec</span>
                }
              </Fragment>
            }
          </div>
        </Stack>
      </Card.Body>
    </Card>
  )
}

function VideoCard1({ type, slug, thumbnail, watchText, watchNowFun, addToPlaylistFun, badge = true, reactBtns = true, title, duration, totalEpisode, seasonNo, episodeNo, subtitle, durationBar, author }) {
  let time;
  if (duration) {
    time = formatDuration(duration)
  }

  return (
    <Card as={Link} to={slug ? slug : "/"} className="mx-auto customize-card position-relative shadow-1 border-0 rounded-0">
      <div className="position-relative">
        <Card.Img variant="top" src={thumbnail ? thumbnail : videoThumb} className="rounded-0 vid-type" />
        {durationBar &&
          <Slider
            id="duartion-bar"
            value={durationBar}
            className="position-absolute bottom-0 start-0"
          />
        }
      </div>
      <Card.Body className="shadow-lg">
        {isUserLogin &&
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Button className="btn-thm-1 p-0" onClick={watchNowFun}>
              <span className="me-2"><PlayArrowRoundedIcon /></span>
              <span>{watchText ? watchText : "Watch Now"}</span>
            </Button>
            <Button className="btn-thm-1 p-0" onClick={addToPlaylistFun}>
              <span className="me-0"><AddIcon /></span>
            </Button>
          </div>
        }
        <Stack gap={1}>
          <Stack direction="horizontal" className="votes" gap={2}>
            {badge &&
              <Badge bg="dark" className="text-uppercase rounded-0">{type}</Badge>
            }
            {reactBtns &&
              <div className="ms-auto">
                <IconButton size="small" onClick={disLiked} className="ms-auto">
                  <ThumbUpOffAltIcon />
                </IconButton>
                <IconButton size="small" onClick={liked}>
                  <ThumbDownOffAltIcon />
                </IconButton>
              </div>
            }
          </Stack>
          <div className="top-tile">
            {title &&
              <h6 className="title">{title}</h6>
            }
          </div>
          <div className="bottom-tile">
            {subtitle &&
              <span className="first-letter py-2 fs-6">{subtitle}</span>
            }
            <Stack direction="horizontal" gap={3}>
              {seasonNo &&
                <span>S{seasonNo} : Ep{episodeNo}</span>
              }
              {time &&
                <div>
                  {(time?.hrs || time?.hrs === 0) &&
                    <span>{leadingZeroFormatter.format(time?.hrs)} Hr :&nbsp;</span>
                  }
                  {(time?.mins || time?.mins === 0) &&
                    <span>{leadingZeroFormatter.format(time?.mins)} Min :&nbsp;</span>
                  }
                  {(time?.sec || time?.sec === 0) &&
                    <span>{leadingZeroFormatter.format(time?.sec)} Sec</span>
                  }
                </div>
              }
              {totalEpisode &&
                <span>{totalEpisode} Episodes</span>
              }
            </Stack>
          </div>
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
      </Card.Body>
    </Card>
  )
}

function HomePageMedia({
  videoActions = true,
  durationBar, watchNowFun,
  slug, title, author, season,
  duration, watchText, thumbnail,
  totalEpisode, addToPlaylistFun,
  customtype
}) {
  const cookies = new Cookies();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.AuthSlice);
  const userplan = user?.currentplan?.plankey;

  return (
    <Card className="mx-auto customize-card position-relative shadow-1 border-0 rounded-0 HomePageMedia">
      <div className="position-relative">
        <Link to={slug} className={`w-100 h-100 ${customtype}`}
          onClick={(e) => {
            if (!user?.currentplan && customtype === 'video') {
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
          <Card.Img variant="top" src={thumbnail ? thumbnail : videoThumb} className="rounded-0 vid-type" />
        </Link>
        {durationBar && isNaN(durationBar) &&
          <Slider
            id="duartion-bar"
            value={durationBar}
            className="position-absolute bottom-0 start-0"
          />
        }
      </div>
      <Card.Body className="shadow-lg">
        <Stack gap={2}>
          <div className="top-tile">
            {title &&
              <Link to={slug} className="w-100" style={{ color: "#003366" }}>
                <h6 className="title">{title}</h6>
              </Link>
            }
          </div>

          <div className="middle-tile">
            <Stack direction="horizontal" className="votes">
              {duration &&
                <div>
                  {(formatDuration(duration).hrs || formatDuration(duration).hrs === 0) &&
                    <Typography variant="body2" component="span">{leadingZeroFormatter.format(formatDuration(duration).hrs)} Hr : </Typography>
                  }
                  {(formatDuration(duration).mins || formatDuration(duration).mins === 0) &&
                    <Typography variant="body2" component="span">{leadingZeroFormatter.format(formatDuration(duration).mins)} Min : </Typography>
                  }
                  {(formatDuration(duration).sec || formatDuration(duration).sec === 0) &&
                    <Typography variant="body2" component="span">{leadingZeroFormatter.format(formatDuration(duration).sec)} Sec</Typography>
                  }
                </div>
              }
              {season &&
                <div>
                  <Typography variant="body2" component="span">{season}</Typography>
                </div>
              }
              {totalEpisode &&
                <div>
                  <Typography variant="body2" component="span">{totalEpisode} Episodes</Typography>
                </div>
              }
              <div className="ms-auto">
                <IconButton size="small">
                  <ThumbUpOffAltIcon />
                </IconButton>
                <Typography variant="body2" component="span">0 %</Typography>
              </div>
            </Stack>
          </div>
          {isUserLogin && videoActions &&
            <div className="d-flex gap-2 align-items-center mb-2">
              <MuiButton
                startIcon={
                  <PlayArrowRoundedIcon
                    style={{ color: "#003366" }}
                  />
                }
                onClick={watchNowFun}
                disableRipple
              >
                <span>{watchText ? watchText : "Watch Now"}</span>
              </MuiButton>
              <IconButton size="small" className="border-icn-btn ms-auto" onClick={addToPlaylistFun} disableRipple>
                <AddRoundedIcon />
              </IconButton>
              <Link to={slug}>
                <IconButton size="small" className="border-icn-btn">
                  <PriorityHighRoundedIcon />
                </IconButton>
              </Link>
            </div>
          }
          <div className="author-tile d-flex gap-2">
            <Link to={`/author/${author?.slug}`}>
              <Avatar
                alt={author?.name}
                src={author?.image}
                sx={{ width: 30, height: 30 }}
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
    </Card >
  )
}

export { SeriesCard, VideoCard, VideoCard1, HomePageMedia };