import { BASEURL, headers, slickSettings } from "../../../utils/helper";
import { HomePageMedia } from "../../../components/frontend/MediaCard";
import { Container, Grid, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import Carousel from 'react-multi-carousel';
import axios from 'axios';

function Recommended() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const getWatchLater = () => {
    setLoading(true)
    axios.get(`${BASEURL}/admin/recomended/series`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success) {
        setData(res.data?.data);
      }
    }).catch((err) => {
      console.log(err);
    }).finally(() => {
      setLoading(false)
    })
  }

  useEffect(() => {
    getWatchLater()
  }, [])

  return (
    <section className="py-10 relative" id="recommended">
      <Container>
        <Grid container>
          <Grid item xs={12} className="pb-6">
            <Typography variant="h3" className="font-extrabold ff-lato text-2xl">More Recommendations</Typography>
          </Grid>
          {!loading &&
            <Grid item xs={12}>
              <Carousel {...slickSettings}>
                {data.map((item, index) => (
                  <div className="p-2 h-100" key={index} >
                    <HomePageMedia
                      customtype={'pureseries'}
                      title={item?.title}
                      thumbnail={item?.thumbnail}
                      slug={`/seriesitem/${item?.slug}`}
                      season={item?.season?.name}
                      videoActions={false}
                      author={item?.author}
                    />
                  </div>
                ))}
              </Carousel>
            </Grid>
          }
        </Grid>
      </Container>
    </section>
  )
}

export default Recommended;