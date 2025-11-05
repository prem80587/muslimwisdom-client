import { HomePageMedia } from '../../../components/frontend/MediaCard';
import { BASEURL, checktoken, headers } from "../../../utils/helper";
import Carousel from 'react-multi-carousel';
import { useEffect, useState } from 'react';
import { Box, Grid } from '@mui/material';
import { toast } from 'react-toastify';
import axios from 'axios';

function WatchLaters() {
  const [watchLaters, setWatchLaters] = useState([])

  const getWatchLater = () => {
    axios.get(`${BASEURL}/user/watchlater/items`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setWatchLaters(res.data?.data);
      }
    }).catch((err) => {
      checktoken(err);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    getWatchLater()
  }, [])

  return (
    <Box id="docs-films" className="relative">
      {(watchLaters.length > 4) ?
        <Carousel
          additionalTransfrom={0}
          arrows
          autoPlaySpeed={3000}
          centerMode={false}
          className="py-2"
          dotListClass=""
          draggable
          focusOnSelect={false}
          infinite={false}
          itemClass="series-item"
          keyBoardControl
          minimumTouchDrag={80}
          pauseOnHover
          renderArrowsWhenDisabled={false}
          renderButtonGroupOutside={false}
          renderDotsOutside={false}
          responsive={{
            desktop: {
              breakpoint: {
                max: 3000,
                min: 1024
              },
              items: 4,
              partialVisibilityGutter: 40
            },
            mobile: {
              breakpoint: {
                max: 464,
                min: 0
              },
              items: 1,
              partialVisibilityGutter: 30
            },
            tablet: {
              breakpoint: {
                max: 1024,
                min: 464
              },
              items: 2,
              partialVisibilityGutter: 30
            }
          }}
          rewind={false}
          rewindWithAnimation={false}
          rtl={false}
          shouldResetAutoplay
          showDots={false}
          sliderClass=""
          slidesToSlide={4}
          swipeable
        >
          {watchLaters && watchLaters?.map((item, index) => (
            <div key={index} className={`p-2 h-100`}>
              <HomePageMedia
                videoActions={false}
                title={item?.videoinfo?.title}
                duration={item?.videoinfo?.duration}
                author={item?.videoinfo?.authorinfo}
                thumbnail={item?.videoinfo?.thumbnail}
                slug={`/videos/${item?.videoinfo?.slug}`}
              />
            </div>
          ))}
        </Carousel>
        :
        <Grid container spacing={2}>
          {watchLaters && watchLaters?.map((item, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <HomePageMedia
                videoActions={false}
                title={item?.videoinfo?.title}
                author={item?.videoinfo?.authorinfo}
                duration={item?.videoinfo?.duration}
                thumbnail={item?.videoinfo?.thumbnail}
                slug={`/videos/${item?.videoinfo?.slug}`}
              />
            </Grid>
          ))}
        </Grid>
      }
    </Box>
  )
}

export default WatchLaters;