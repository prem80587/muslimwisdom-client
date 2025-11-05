import { Box, Button, Card, CardContent, Container, Grid, Stack, Typography, Tooltip } from '@mui/material';
import ButtonSpinner from '../../components/frontend/ButtonSpinner';
import { BASEURL, headers, checktoken } from '../../utils/helper';
import { addMessage } from '../../redux/slices/MessageSlice';
import { useDispatch, useSelector } from 'react-redux';
import Toaster from '../../components/common/Toaster';
import { useNavigate } from 'react-router-dom';
import { icons } from '../../assets/js/icons';
import { Fragment, useState } from 'react';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import { Helmet } from "react-helmet";
import axios from 'axios';

const plan = [
  {
    name: "Inquirer's Pass",
    price: { monthly: 6.90, halfYearly: 39.90, yearly: 69.90 },
    ids: { monthly: '65fab7048775a1b7bcf88029', halfYearly: '65fab7b26fa41b528486c595', yearly: '65fab85d2f4155e162e07eb9' },
    plankey: { monthly: 'inquirers_pass_month', halfYearly: 'inquirers_pass_semi', yearly: 'inquirers_pass_annual' },
    trial: "Free trials: 3 days for all the videos",
    features: [
      "Access to all video clips",
      "Access to transcripts of all episodes",
      "Access to real-time translation of all transcripts to 80 languages",
      "Access to different opinions of top Islamic scholars about controversial religious issues"
    ]
  },
  {
    name: "Scholar's Gateway",
    price: { monthly: 8.90, halfYearly: 49.90, yearly: 89.90 },
    ids: { monthly: '65fab94345cdc266aee72d2a', halfYearly: '65fab9a4b5235a043be356a4', yearly: '65fab9f15caa79eb6c201488' },
    plankey: { monthly: 'scholars_gateway_month', halfYearly: 'scholars_gateway_semi', yearly: 'scholars_gateway_annual' },
    trial: "Free trials: 3 days for only AI tools at a max of 6000 Words usage",
    features: [
      "Access to all transcripts",
      "Access to Research within Muslimwisdom",
      "Access to article making by chatgpt",
      "Access to Doc reader and Link reader",
      "Access to Learning path",
      "Access to Wisdomgpt (full chatgpt features)",
      "Access to Features Scholar’s profiles",
      "Access to Featured content"
    ]
  },
  {
    name: "Wisdom Weaver",
    price: { monthly: 12.90, halfYearly: 69.90, yearly: 129.90 },
    ids: { monthly: '65faba7ac6ad08e98e68c117', halfYearly: '65fabafedf3c1137ae000d58', yearly: '65fabb45bf5027b5de1062fb' },
    plankey: { monthly: 'wisdom_weaver_month', halfYearly: 'wisdom_weaver_semi', yearly: 'wisdom_weaver_annual' },
    trial: "Free Trial: 3 days for the entire website and a max of 6000 words use of AI tools",
    features: [
      "Access to all features of Inquirer's Pass",
      "Access to all features of Scholar's Gateway"
    ]
  },
]

function Subscriptions() {
  const [tab, setTab] = useState(0)
  return (
    <Fragment>
      <Helmet>
        <title>Membership | Muslim Wisdom</title>
        <meta property="og:title" content={'AltaChat'} />: for SEO
      </Helmet>
      <Box id="Subscriptions" className="bg-gray-100">
        <section className="py-10 border-t-[1px] border-border">
          <Container>
            <Box>
              <Typography variant="h2" className="ff-jost capitalize font-semibold text-5xl text-primary-main text-center">Membership</Typography>
              <Typography variant="body2" className="font-medium py-2 text-sm text-center text-primary-main w-full md:w-5/6 mx-auto ff-lato">You're not simply acquiring the full functionalities of GPT-4 (excluding DLL); you're also gaining entry to lectures by esteemed Muslim scholars rarely accessible outside their native languages, alongside utilisation of the most advanced AI-driven tools for your educational and research endeavours.</Typography>
            </Box>
            <Box className="flex justify-center py-7">
              <Box className="shadow-lg px-[20px] py-[10px] rounded-md">
                <Button className={`tab-btn transition-custom${tab === 0 ? " active" : ""}`} onClick={() => { setTab(0) }}>monthly</Button>
                <Tooltip title="6 Monthly" placement="top" arrow>
                  <Button className={`tab-btn transition-custom${tab === 1 ? " active" : ""}`} onClick={() => { setTab(1) }}>semi annual</Button>
                </Tooltip>
                <Button className={`tab-btn transition-custom${tab === 2 ? " active" : ""}`} onClick={() => { setTab(2) }}>annual</Button>
              </Box>
            </Box>
            <Box>
              <Box role="tabpanel" hidden={tab !== 0} id="detail-tabpanel" aria-labelledby="detail-tab">
                <Grid container spacing={2} className="justify-center">
                  {plan.map((item, i) => (
                    <Grid key={`item-${i}`} item >
                      <PriceCard
                        name={item?.name}
                        price={item?.price?.monthly}
                        id={item?.ids?.monthly}
                        trial={item?.trial}
                        features={item?.features}
                        plankey={item?.plankey.monthly}
                      />
                    </Grid>
                  ))
                  }
                  {/* <Grid item >
                    <Payg />
                  </Grid> */}
                </Grid>
              </Box>
              <Box role="tabpanel" hidden={tab !== 1} id="detail-tabpanel" aria-labelledby="detail-tab">
                <Grid container spacing={2} className="justify-center">
                  {plan.map((item, i) => (
                    <Grid key={`item-${i}`} item >
                      <PriceCard
                        name={item?.name}
                        price={item?.price?.halfYearly}
                        id={item?.ids?.halfYearly}
                        trial={item?.trial}
                        features={item?.features}
                        plankey={item?.plankey.halfYearly}
                      />
                    </Grid>
                  ))
                  }
                  {/* <Grid item >
                    <Payg />
                  </Grid> */}
                </Grid>
              </Box>
              <Box role="tabpanel" hidden={tab !== 2} id="detail-tabpanel" aria-labelledby="detail-tab">
                <Grid container spacing={2} className="justify-center">
                  {plan.map((item, i) => (
                    <Grid key={`item-${i}`} item >
                      <PriceCard
                        name={item?.name}
                        price={item?.price?.yearly}
                        id={item?.ids?.yearly}
                        trial={item?.trial}
                        features={item?.features}
                        plankey={item?.plankey.yearly}
                      />
                    </Grid>
                  ))
                  }
                  {/* <Grid item >
                    <Payg />
                  </Grid> */}
                </Grid>
              </Box>
            </Box>
          </Container>
        </section>
      </Box>
    </Fragment>
  )
}

const PriceCard = ({ name, price, trial, features, id, plankey }) => {
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const navigate = useNavigate();
  const isLogin = Boolean(cookies.get("auth"));
  const [spinner, setSpinner] = useState(false);
  const { currentplan } = useSelector(state => state.AuthSlice)
  const { data: istrial } = useSelector(state => state.IsTrialSlice)

  const CreatePaymentLink = (id) => {
    setSpinner(true)
    axios.post(`${BASEURL}/admin/create/payment`, { id: id }, {
      headers: headers()
    }).then((res) => {
      setSpinner(false)
      if (res.data.success === true) {
        dispatch(addMessage({ msg: 'You all are set!' }))
        window.location.replace(res.data.data.url);
      }
    }).catch((err) => {
      setSpinner(false)
      checktoken(err)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const upgradePlan = (id) => {
    setSpinner(true)
    axios.post(`${BASEURL}/admin/update/payment`, { id: id }, {
      headers: headers()
    }).then((res) => {
      setSpinner(false)
      if (res.data.success === true) {
        dispatch(addMessage({ msg: 'You all are set!' }))
        navigate('/user')
      }
    }).catch((err) => {
      checktoken(err)
      setSpinner(false)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  return (
    <Card className="border-[2px] max-w-[275px] h-full shadow-md hover:shadow-lg border-border hover:border-primary-light bg-primary-light transition-custom">
      <Toaster />
      <CardContent className="rounded-br-[100px] bg-white h-full">
        <Stack spacing={3} className="min-h-[170px]">
          <Typography variant="h6" className="text-center ff-jost text-2xl font-bold text-primary-main">{name}</Typography>
          <Typography variant="body1" className="text-center text-4xl font-semibold text-primary-main ff-lato">
            <span className="font-normal">$</span>{price.toFixed(2)}</Typography>
          <Typography variant="body2" style={{ minHeight: '65px' }} className="text-center font-medium text-gray-500 ff-lato">
            <Typography variant="body2" component="span" className="text-center ff-lato text-primary-main text-base font-semibold">Free trial : </Typography>
            {trial}</Typography>
        </Stack>
        {console.log(currentplan)}
        <Box className="py-7">
          {(isLogin && currentplan?.plankey === plankey) ?
            <Button size="large" className="w-full bg-secondary-main hover:bg-secondary-main text-white">Active Plan</Button> :
            <Button size="large" onClick={() => {
              if (cookies.get('auth') && !currentplan) {
                CreatePaymentLink(id)
              }else if (cookies.get('auth') && currentplan && (currentplan?.status === 'trialing' || currentplan?.status === 'canceled')) {
                CreatePaymentLink(id)
              } else if ((currentplan?.status === 'active')) {
                upgradePlan(id)
              } else {
                navigate(`/login?priceid=${id}`)
              }
            }} className="w-full bg-primary-light hover:bg-primary-main text-white">
              {isLogin && (currentplan?.status === 'active') ?
                'Upgrade' :
                istrial?.isTrial === true && !currentplan ?
                  'Buy Now' : 'Get started'} {spinner === true && <ButtonSpinner />}
            </Button>
          }
        </Box>
        <Stack spacing={1}>
          {features && features.map((item, i) => (
            <Box key={`item-${i}`} className="flex w-full gap-1 text-gray-500">
              {<icons.MuiTaskAlt className="text-lg" />}
              <Typography variant="body2" className="font-medium ff-lato">{item}</Typography>
            </Box>
          ))
          }
        </Stack>
      </CardContent>
    </Card>
  )
}
const Payg = () => {
  return (
    <Card className="border-[2px] mx-auto max-w-[275px] h-full shadow-md hover:shadow-lg border-border hover:border-primary-light bg-primary-light transition-custom">
      <CardContent className="rounded-br-[100px] bg-white h-full">
        <Stack spacing={3} className="min-h-[170px]">
          <Typography variant="h6" className="text-center ff-jost text-2xl font-bold text-primary-main">Pay As You Go</Typography>
          <Typography variant="body1" className="text-center text-4xl font-semibold text-primary-main ff-lato">
            <span className="font-normal">$</span>1.50
            <Typography variant="body2" component="span">(Each episode)</Typography>
          </Typography>
        </Stack>
        <Box className="py-7">
          <Button size="large" onClick={() => { alert('65fabcaa950b41e63cccfb60') }} className="w-full bg-primary-light hover:bg-primary-main text-white">Get started</Button>
        </Box>
        <Box className="flex w-full gap-1 text-gray-500">
          {<icons.MuiTaskAlt className="text-lg" />}
          <Typography variant="body2" className="font-medium">Wisdomchat use: $1 per 10 pages (3000 words)</Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Subscriptions;