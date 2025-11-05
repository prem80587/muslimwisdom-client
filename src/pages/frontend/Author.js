import { Avatar, Box, Container, Grid, Typography } from '@mui/material';
import { BannerSkeleton } from '../../components/frontend/Skeleton';
import { GET_AUTHOR_INFO } from '../../redux/saga/sagaConst';
import { TopBanner } from '../../components/frontend/Media';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';

function Author() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { authslug } = useParams()
  const urlRegex = />(https?:\/\/[^\s]+)</g
  const user = useSelector(state => state.AuthSlice)
  const totalwords = useSelector(state => state.WordCountSlice)
  const { singleAuthor } = useSelector(state => state.AuthorSlice)

  useEffect(() => {
    if (authslug) {
      const userplan = user?.currentplan?.plankey;
      if (!user?.currentplan) {
        navigate('/home')
      } else if ((userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
        navigate('/home')
      } else if ((userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual')) {
        dispatch({ type: GET_AUTHOR_INFO, payload: authslug })
      } else if ((userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
        dispatch({ type: GET_AUTHOR_INFO, payload: authslug })
      } else {
        navigate('/home')
      }
    }

    //eslint-disable-next-line
  }, [dispatch])

  return (
    <div id="Author">
      <section className="main-sec position-relative py-10">
        {singleAuthor?.loading ?
          <BannerSkeleton /> :
          <TopBanner
            leadTitle={singleAuthor?.data?.name}
            otherBtn={{ slug: `/author-content/${singleAuthor?.data?.slug}`, text: "All Content" }}
          />
        }
      </section>

      <section className="py-10">
        <Container>
          {!singleAuthor?.loading &&
            <Grid container spacing={2}>
              <Grid item xs={12} sm="auto">
                <Box className="aspect-square max-w-[200px] min-w-[100px]">
                  <Avatar className="m-auto h-full w-full" alt={`${singleAuthor?.data?.name}-img`} src={singleAuthor?.data?.image} />
                </Box>
              </Grid>
              <Grid item xs={12} sm="auto">
                <Typography variant="h3" className="text-2xl ff-lato"><b>Name : </b>{singleAuthor?.data?.name}</Typography>
              </Grid>
              {singleAuthor?.data?.about &&
                <Grid item xs={12} sm={10} md={9}>
                  <Typography className="font-semibold ff-lato mb-[12px]" >About:</Typography>
                  <div className="paragraph" dangerouslySetInnerHTML={{ __html: singleAuthor?.data?.about.replaceAll(urlRegex, '>Click Here</a><') }} />
                </Grid>
              }
            </Grid>
          }
        </Container>
      </section>
    </div>
  )
}

export default Author;