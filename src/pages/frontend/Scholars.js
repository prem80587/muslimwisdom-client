import { GET_CATEGORY_CONTENT_REQ } from '../../redux/saga/sagaConst';
import { VideoSkeleton } from '../../components/frontend/Skeleton';
import AuthorCard from '../../components/frontend/AuthorCard';
import { TopBanner } from "../../components/frontend/Media"
import { useDispatch, useSelector } from 'react-redux';
import Toaster from '../../components/common/Toaster';
import { Grid, Container } from '@mui/material';
import { useLocation } from "react-router-dom";
import { Fragment, useEffect } from 'react';

const Scholars = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const slug = location.pathname.slice(1);
  const { data: scholars, loading } = useSelector(state => state.CategoryContentSlice)
  const pageData = useSelector(state => state.PageSlice).find(item => item.slug === slug)

  useEffect(() => {
    dispatch({ type: GET_CATEGORY_CONTENT_REQ, payload: pageData })

    //eslint-disable-next-line
  }, [dispatch])

  return (
    <div id="Scholars">
      <Toaster />
      <section className="main-sec position-relative py-3">
        <TopBanner
          leadTitle={'Our Scholars'}
          leadPara={'Our Scholars'}
        />
      </section>
      <section className="sec scholars py-5">
        <Container>
          <Grid container rowSpacing={3} columnSpacing={2}>
            {
              (loading === false && scholars !== null) ? scholars.map((item, index) => {
                return (
                  <Grid key={index} item xs={6} sm={6} md={4} lg={3} className="mb-4">
                    <AuthorCard
                      slug={`/author/${item.slug}`}
                      thumbnail={item.image}
                      title={item.name}
                      type={'author'}
                    />
                  </Grid>
                )
              }) :
                <Fragment>
                  <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                    <VideoSkeleton />
                  </Grid>
                  <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                    <VideoSkeleton />
                  </Grid>
                  <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                    <VideoSkeleton />
                  </Grid>
                  <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                    <VideoSkeleton />
                  </Grid>
                </Fragment>
            }
          </Grid>
        </Container>
      </section>
    </div>
  )
}

export default Scholars;