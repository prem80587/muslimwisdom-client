import { Avatar, Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { BASEURL, headers, slickSettings } from "../../../utils/helper";
import { openModal } from '../../../redux/slices/ModalSlice';
import { Fragment, useEffect, useState } from "react";
import Carousel from "react-multi-carousel";
import { Link, useNavigate } from "react-router-dom";
import { Cookies } from 'react-cookie';
import axios from "axios";
import { useDispatch, useSelector } from 'react-redux'

function Scholars() {
  const cookies = new Cookies();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.AuthSlice);
  const userplan = user?.currentplan?.plankey;
  const [loading, setLoading] = useState(false)
  const [scholars, setScholars] = useState([])

  const getExperts = () => {
    setLoading(true)
    axios.get(`${BASEURL}/expert/list`, {
      headers: headers()
    }).then((res) => {
      setScholars(res.data?.data)
    }).catch((err) => {
      console.log(err)
    }).finally(() => {
      setLoading(false)
    })
  }

  useEffect(() => {
    getExperts()
  }, [])


  return (
    <section className="py-10 bg-blue-100">
      <Container>
        <Grid container>
          <Grid item xs={12} className="pb-6">
            <Typography variant="h3" className="font-extrabold ff-lato text-2xl">Scholars</Typography>
          </Grid>
          {!loading &&
            <Grid item xs={12}>
              {scholars?.length > 4 ?
                <Carousel {...slickSettings}>
                  {scholars.map((item, index) => (
                    <div className="p-2 h-100" key={index} >
                      <Card className="h-full">
                        <CardContent>
                          <Box className="h-[200px] w-[200px] mx-auto">
                            <Link to={`/author-content/${item?.slug}`}
                              className="h-full w-full"
                              onClick={(e) => {
                                if (!user?.currentplan || !cookies.get('auth')) {
                                  e.preventDefault();
                                  dispatch(openModal(true));
                                } else if (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual') {
                                  e.preventDefault();
                                  dispatch(openModal(true));
                                } else {
                                  navigate(`/author-content/${item?.slug}`)
                                }
                              }}>
                              <Avatar
                                src={item?.image}
                                className="h-full w-full object-cover rounded-full"
                              />
                            </Link>
                          </Box>
                          <Link to={`/author-content/${item?.slug}`}
                            onClick={(e) => {
                              if (!user?.currentplan || !cookies.get('auth')) {
                                e.preventDefault();
                                dispatch(openModal(true));
                              } else if (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual') {
                                e.preventDefault();
                                dispatch(openModal(true));
                              } else {
                                navigate(`/author-content/${item?.slug}`)
                              }
                            }}
                            className="block font-medium text-xl text-center pt-3 text-gray-700">{item?.name}</Link>
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </Carousel> :
                <Fragment>
                  {scholars.map((item, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index} className="mb-4">
                      <Card className="h-full">
                        <CardContent>
                          <Box className="h-[200px] w-[200px] mx-auto">
                            <Avatar
                              src={item?.image}
                              className="h-full w-full object-cover rounded-full"
                            />
                          </Box>
                          <Link to={`/author/${item?.slug}`}
                            onClick={(e) => {
                              if (!user?.currentplan || !cookies.get('auth')) {
                                e.preventDefault();
                                dispatch(openModal(true));
                              } else if (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual') {
                                e.preventDefault();
                                dispatch(openModal(true));
                              } else {
                                navigate(`/author/${item?.slug}`)
                              }
                            }}
                            className="block font-medium text-xl text-center pt-3 text-gray-700">{item?.name}</Link>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                  }
                </Fragment>
              }
            </Grid>
          }
        </Grid>
      </Container>
    </section>
  )
}

export default Scholars;