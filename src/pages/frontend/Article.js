import { Box, Button, Container, Grid, Typography } from '@mui/material';
import { VideoSkeleton } from '../../components/frontend/Skeleton';
import image from '../../assets/images/pages/meditation.jpg'
import { Fragment, useEffect, useState } from 'react';
import Media from '../../components/frontend/Media';
import { BASEURL } from '../../utils/helper';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Article() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    axios(`${BASEURL}/articles`)
      .then((res) => {
        setData(res.data.data)
      })
      .catch((err) => {
        console.log(err)
      }).finally(() => {
        setLoading(false)
      })
  }, [])

  return (
    <div id="Article">
      <section className="py-10 border-t-[1px] border-solid border-border">
        <Container>
          <Typography variant="h3" className="ff-jost text-3xl pb-[8px]">Featured Articles</Typography>
          <Grid container>
            <Grid item xs={12} md={8} className="h-auto md:max-h-[450px]">
              <Box className="relative h-full">
                <Button LinkComponent={Link} to={`/single-blog/${data[0]?.slug}` ?? ""} className="p-0 normal-case h-full w-full" disableRipple>
                  <img className="w-full h-full object-cover" src={data[0]?.thumbnail ?? image} alt="img" />
                  {data[0]?.title &&
                    <Box className="absolute bottom-0 end-0 start-0 p-[8px] featured-article">
                      <Typography variant="h6" className="text-white text-xl leading-[1.2]">{data[0]?.title}</Typography>
                    </Box>
                  }
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={4} className="max-h-auto md:max-h-[450px]">
              <Grid container className="h-full">
                <Grid item xs={12} sm={6} md={12} className="h-[300px] md:h-1/2">
                  <Box className="relative h-full">
                    <Button LinkComponent={Link} to={`/single-blog/${data[1]?.slug}` ?? ""} className="p-0 normal-case h-full w-full" disableRipple>
                      <img className="w-full h-full object-cover" src={data[1]?.thumbnail ?? image} alt="img" />
                      {data[1]?.title &&
                        <Box className="absolute bottom-0 end-0 start-0 p-[8px] featured-article">
                          <Typography variant="h6" className="text-white text-xl leading-[1.2]">{data[1]?.title}</Typography>
                        </Box>
                      }
                    </Button>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6} md={12} className="h-[300px] md:h-1/2">
                  <Box className="relative h-full">
                    <Button LinkComponent={Link} to={`/single-blog/${data[2]?.slug}` ?? ""} className="p-0 normal-case h-full w-full" disableRipple>
                      <img className="w-full h-full object-cover" src={data[2]?.thumbnail ?? image} alt="img" />
                      {data[2]?.title &&
                        <Box className="absolute bottom-0 end-0 start-0 p-[8px] featured-article">
                          <Typography variant="h6" className="text-white text-xl leading-[1.2]">{data[2]?.title}</Typography>
                        </Box>
                      }
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Typography variant="h3" className="ff-jost text-3xl pb-[8px]">Other Articles</Typography>
          <Grid container rowSpacing={3} columnSpacing={2}>
            {!loading ? data.map((item, index) => (
              <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
                <Media
                  slug={`/single-blog/${item.slug}`}
                  thumbnail={item.thumbnail}
                  title={item.title}
                  type={"article"}
                />
              </Grid>
            )) :
              <Fragment>
                {new Array(4).fill(1).map((_, i) => (
                  <Grid item key={i} xs={12} sm={6} md={4} lg={3}>
                    <VideoSkeleton />
                  </Grid>
                ))
                }
              </Fragment>
            }
          </Grid>
        </Container>
      </section>
    </div>
  )
}

export default Article;