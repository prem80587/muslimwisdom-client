import { Box, Button, Card, CardContent, Container, Divider, Grid, Stack, Typography } from '@mui/material';
import { icons } from '../../assets/js/icons';
import { images } from "../../assets/images"

const gifts = [
  {
    name: "3-Month Gift", price: 35, features: [
      "Feature 1", "Feature 2", "Feature 3", "Feature 4",
    ]
  },
  {
    name: "Annual Gift", price: 99, features: [
      "Feature 1", "Feature 2", "Feature 3", "Feature 4",
    ]
  },
  {
    name: "Wisdom + Gift", price: 299, features: [
      "Feature 1", "Feature 2", "Feature 3", "Feature 4",
    ]
  },
]

function Gift() {
  return (
    <Box id="Gift">
      <section className="main-sec relative py-10">
        <div className="position-absolute top-0 bottom-0 w-100 h-100 video-cover-image cover-overlay">
          <img src={images?.defaultBanner} alt="banner-img" className="object-fit-cover w-100 h-100" />
        </div>
        <Container className="relative z-1 text-white">
          <Grid container className="h-full" spacing={1}>
            <Grid item xs={12}>
              <h1 className="lead-title">Give the Gift of Wisdom</h1>
            </Grid>
            <Grid item md={8} className="grow">
              <Typography component="p" className="lead-para font-medium ff-lato">What greater gift can you give to someone you care about than the knowledge and the tools to create the life they truly desire?</Typography>
            </Grid>
            <Grid item md={8}>
              <Stack direction="row" spacing={3}>
                <Button LinkComponent="a" href="#pricing-card" className="border-btn ff-lato">Gift now</Button>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section className="pt-10">
        <Container>
          <Box>
            <Typography variant="body1">Your gift provides a loved one with Wisdom content that inspires their expansion of consciousness and supports an important cause: Wisdom&apos;s vision to empower the evolution of consciousness, and our mission to create a transformational network that empowers a global conscious community. Thank you for being a member and for helping to grow this awakening global community!</Typography>
          </Box>
          <Grid container spacing={2} className="justify-center pt-10">
            <Grid item xs={12}>
              <Typography variant="h6" className="text-primary-main text-4xl text-center font-semibold">How it Works</Typography>
            </Grid>
            <Grid item xs={10} md={3}>
              <Box className="text-center">
                <Typography variant="body1" className="text-center text-xl py-2 ff-lato font-medium">Step 1</Typography>
                <Box
                  className="inline-block rounded-full p-3 bg-primary-main text-white"
                >{<icons.GiftIcon_1 className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-i4bv87-MuiSvgIcon-root text-7xl" />}</Box>
                <Typography variant="body2" className="text-center py-2">Select a gift and add a personal message</Typography>
              </Box>
            </Grid>
            <Grid item xs={10} md={3}>
              <Box className="text-center">
                <Typography variant="body1" className="text-center text-xl py-2 ff-lato font-medium">Step 2</Typography>
                <Box
                  className="inline-block rounded-full p-3 bg-primary-main text-white"
                >{<icons.DateIcon_1 className="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-i4bv87-MuiSvgIcon-root text-7xl" />}</Box>
                <Typography variant="body2" className="text-center py-2">Choose a delivery date for the gift</Typography>
              </Box>
            </Grid>
            <Grid item xs={10} md={3}>
              <Box className="text-center">
                <Typography variant="body1" className="text-center text-xl py-2 ff-lato font-medium">Step 3</Typography>
                <Box
                  className="inline-block rounded-full p-3 bg-primary-main text-white"
                >{<icons.MuiAccount className="text-7xl" />}</Box>
                <Typography variant="body2" className="text-center py-2">They receive the gift via email</Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </section>

      <section id="pricing-card" className="pt-10">
        <Container>
          <Typography variant="h6" className="text-primary-main text-4xl text-center font-semibold">Select Your Gift</Typography>
          <Grid container spacing={2} className="pt-10">
            {gifts.map((item) => (
              <Grid item xs={11} sm={6} md={3} key={item?.name} className="mx-auto">
                <PriceCard
                  name={item?.name}
                  price={item?.price}
                  features={item?.features}
                />
              </Grid>
            ))
            }
          </Grid>
          <Typography variant="body2" className="text-center mt-6">Gift Subscriptions must be given within six months of purchase and redeemed and activated within one year of purchase date. Void where prohibited by law. The Gift Subscription is not refundable or redeemable for cash or any other goods or services and cannot be combined with any other offers, coupons, discounts or promotions.  The Gift Subscription cannot be sold, transferred, exchanged or credited towards purchase of other subscriptions.</Typography>
        </Container>
      </section>

      <section id="pricing-card" className="py-10">
        <Container>
          <Typography variant="h6" className="text-primary-main text-4xl text-center font-semibold">Details and FAQs</Typography>
          <Grid container spacing={2}>
            {new Array(7).fill(1).map((_, i) => (
              <Grid item xs={12} sm={6} key={`item-${i}`}>
                <Card className="shadow-xl">
                  <CardContent>
                    <Box>
                      <Typography variant="h4" className="font-medium ff-lato text-xl">Can anyone purchase a gift?</Typography>
                      <Typography variant="body1">Only existing Wisdom members will be able to purchase gifts directly on the website only. In the future we will allow users who are not signed up for Wisdom to purchase a gift.</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
            }
          </Grid>
        </Container>
      </section>
    </Box>
  )
}

const PriceCard = ({ name, price, trial, features }) => {
  return (
    <Card className="border-[2px] mx-auto max-w-[275px] h-full shadow-md hover:shadow-lg border-border hover:border-primary-light bg-primary-light transition-custom">
      <CardContent className="rounded-br-[100px] bg-white h-full">
        <Stack spacing={3}>
          <Typography variant="h6" className="text-center ff-jost text-2xl font-bold text-primary-main">{name}</Typography>
          <Typography variant="body1" className="text-center text-4xl font-semibold text-primary-main">${price}</Typography>
        </Stack>
        <Divider className="border-black my-4" />
        <Stack spacing={2}>
          {features && features.map((item, i) => (
            <Typography key={`item-${i}`} variant="body2" className="font-medium">{item}</Typography>
          ))
          }
        </Stack>
        <Box className="py-7">
          <Button size="large" className="w-full bg-primary-light hover:bg-primary-main text-white">Get started</Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default Gift;