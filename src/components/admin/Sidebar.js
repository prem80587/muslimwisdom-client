import { Link, useLocation } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import { Nav } from 'react-bootstrap';
import { Fragment } from 'react';
import { Box, Button, Stack } from '@mui/material';
import logo from "../../assets/images/logo.png"
import { icons } from "../../assets/js/icons"

const { MuiGrid, MuiUsers, MuiAdmin, MuiAuthor, MuiCategory, MuiMedia, MuiArticle, MuiFeatured, MuiTransaction } = icons

const Sidebar = () => {
  const { pathname } = useLocation()

  const navItems = [
    { text: 'Dashboard', path: '/admin', icon: MuiGrid },
    { text: 'Admin', path: '/admin/list', icon: MuiAdmin },
    { text: 'User', path: '/admin/user/list', icon: MuiUsers },
    { text: 'Author', path: '/admin/authors', icon: MuiAuthor },
    { text: 'Videos/Audio/Docs', path: '/admin/videos', icon: MuiMedia },
    { text: 'Series', path: '/admin/series', icon: MuiMedia },
    { text: 'Categories', path: '/admin/categories', icon: MuiCategory },
    { text: 'Blogs', path: '/admin/articles', icon: MuiArticle },
    { text: 'Featured Content', path: '/admin/prompts', icon: MuiFeatured },
    { text: 'Home Videos', path: '/admin/homevideos', icon: MuiTransaction },
    { text: 'Transactions', path: '/admin/transactions', icon: MuiTransaction },
  ]

  return (
    <Fragment>
      <Box className="bg-green1-x-dark border-e-[1px] border-solid border-e-white">
        <Stack spacing={2}>
          <Box className="py-2">
            <Button
              LinkComponent={Link}
              to="/admin"
              startIcon={
                <img className="w-[40px] h-[40px] object-cover rounded-full border-solid border-[1px] border-white p-[2px]" src={logo} alt="logo" />
              }
              className="w-full font-semibold text-white text-2xl ff-jost"
            >Wisdomhub</Button>
          </Box>
          <Stack spacing={1} className="px-[12px] pb-2">
            {
              navItems && navItems.map((item, i) => (
                <Box className="mx-2" key={`key-${i}`}>
                  <Button LinkComponent={Link} startIcon={item?.icon} to={item.path}
                    className={`admin-nav${pathname.includes(item.path) ? " active" : ""}`}>{item.text}</Button>
                </Box>
              ))
            }
          </Stack>
        </Stack>
      </Box>
    </Fragment>
  )
}

export default Sidebar;