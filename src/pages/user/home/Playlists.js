import { Box, Button, Container, Grid, Typography } from "@mui/material";
import WatchLaters from "./WatchLaters";
import Favorites from "./Favorites";
import { Fragment, useEffect, useState } from "react";
import axios from "axios";
import { BASEURL, headers } from "../../../utils/helper";

function Playlists() {
  const [tab, setTab] = useState(0)
  const [favorites, setFavorites] = useState([])
  const [watchLaters, setWatchLaters] = useState([])

  const getFavorites = () => {
    axios.get(`${BASEURL}/favorite/item/list`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setFavorites(res.data.data);
      }
    }).catch((err) => {
      console.log(err);
    })
  }
  const getWatchLater = () => {
    axios.get(`${BASEURL}/user/watchlater/items`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setWatchLaters(res.data?.data);
      }
    }).catch((err) => {
      console.log(err);
    })
  }

  useEffect(() => {
    getFavorites()
    getWatchLater()
  }, [])

  return (
    <Fragment>
      {(favorites.length > 0 || watchLaters.length > 0) &&
        <section className="py-10">
          <Container>
            <Grid container>
              <Grid item xs={12} className="pb-6">
                <Box className="flex pb-7">
                  <Typography variant="h3" className="font-extrabold ff-lato text-2xl pe-3">My Playlists</Typography>
                  <Button className={`playlist-tabs ff-lato normal-case ${tab === 0 ? " active" : ""}`} onClick={() => { setTab(0) }}>Watch Later</Button>
                  <Button className={`playlist-tabs ff-lato normal-case ${tab === 1 ? " active" : ""}`} onClick={() => { setTab(1) }}>Favorite</Button>
                </Box>
                <Box role="tabpanel" hidden={tab !== 0} id="detail-tabpanel" aria-labelledby="detail-tab">
                  <WatchLaters />
                </Box>
                <Box role="tabpanel" hidden={tab !== 1} id="detail-tabpanel" aria-labelledby="detail-tab">
                  <Favorites />
                </Box>
              </Grid>
            </Grid>
          </Container>
        </section>
      }
    </Fragment>
  )
}

export default Playlists;