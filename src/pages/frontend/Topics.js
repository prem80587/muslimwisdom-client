import { BannerSkeleton, TopicSkeleton } from '../../components/frontend/Skeleton';
import KeyboardDoubleArrowRightRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowRightRounded';
import { TopBanner } from '../../components/frontend/Media';
import { Container, Grid, Typography } from '@mui/material';
import { BASEURL, isUserLogin } from '../../utils/helper';
import { Fragment, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';

function Topics() {
  const location = useLocation()
  const [data, setData] = useState([])
  const slug = location.pathname.slice(1)
  const [isLoading, setIsLoading] = useState(false)
  const pageData = useSelector(state => state.PageSlice).find(item => item.slug === slug)

  useEffect(() => {
    axios(`${BASEURL}/category/${pageData.slug}`)
      .then((res) => {
        setData(res.data.data)
        setIsLoading(true)
      })
      .catch((err) => {
        console.log(err);
      })

    //eslint-disable-next-line
  }, [])

  return (
    <div id="Topics">
      <section className="main-sec position-relative py-3">
        {isLoading ?
          <TopBanner
            userLogin={isUserLogin}
            banner={pageData?.image}
            leadTitle={pageData?.name}
            leadPara={pageData?.subtitle}
          /> :
          <BannerSkeleton />
        }
      </section>

      <section className="sec topics-wrapper py-5">
        <Container>
          {isLoading ?
            <Grid container rowSpacing={5}>
              {data && data.map((item, index) => (
                <Grid item key={index} xs={12} className="topic-category">
                  <Typography variant="h4" className="ff-jost text-3xl pb-[16px]">{item.name}<KeyboardDoubleArrowRightRoundedIcon /></Typography>
                  <Grid container columnSpacing={4} rowSpacing={1.5}>
                    {item.subcategories.map((subItem, subIndex) => (
                      <Grid item key={subIndex} xs={12} md={4}>
                        <Link to={`/${subItem.slug}`}>
                          <p className="hover:text-primary-main hover:tracking-wide transition-custom">{subItem.name}</p></Link>
                      </Grid>
                    ))
                    }
                  </Grid>
                </Grid>
              ))}
            </Grid> :
            <Fragment>
              <TopicSkeleton />
              <TopicSkeleton />
            </Fragment>
          }
        </Container>
      </section>
    </div>
  )
}

export default Topics;