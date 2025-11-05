import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Button as MuiBtn, Menu, MenuItem, Avatar, Stack, Typography, Tooltip } from "@mui/material";
import CardMembershipIcon from '@mui/icons-material/CardMembership';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { headers, checktoken, BASEURL } from "../../utils/helper";
import { AddProject } from '../../redux/slices/ProjectSlice';
import { useDispatch, useSelector } from 'react-redux';
import { addAuth } from '../../redux/slices/AuthSlice';
import ButtonSpinner from '../frontend/ButtonSpinner';
import TourIcon from '@mui/icons-material/Tour';
import { icons } from "../../assets/js/icons";
import { Fragment, useState } from "react";
import Button from '@mui/material/Button';
import { useTour } from '@reactour/tour';
import { Cookies } from 'react-cookie';
import axios from "axios";

const Header = () => {
  const { _id, image } = useSelector((state) => state.AuthSlice)
  const [spinner, setSpinner] = useState(false)
  const [anchor, setAnchor] = useState(null)
  const { pathname } = useLocation()
  const { setIsOpen } = useTour()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const cookies = new Cookies()
  const open = Boolean(anchor)
  const { id } = useParams()

  const logOut = (e) => {
    setSpinner(true)
    e.preventDefault();
    axios.post(`${BASEURL}/logout`, { id: _id }, {
      headers: headers(),
    }).then((res) => {
      if (res.data?.success === true) {
        cookies.remove("auth", { path: "/" });
        localStorage.clear();
        dispatch(addAuth({}));
        dispatch(AddProject({}))
        // navigate(res.data.redirect);
        window.location.assign(res.data.redirect)
      }
      setSpinner(false);
    }).catch((err) => {
      checktoken(err);
      setSpinner(false);
    });
  };

  const StartUserTour = () => {
    setIsOpen(true)
  }

  return (
    <div id="chat-header" className="d-flex justify-content-between py-2 px-3 shadow-sm align-items-center flex-wrap sticky top-0">
      <div className="d-flex d-md-block justify-content-between flex-grow-1 mb-3 mb-sm-0">
        <Typography variant="h3" className="text-xl ff-lato font-medium text-gray-600">
          {pathname === '/user/chat/projects' && 'Projects'}
          {pathname === '/user/chat/scrap-list' && 'Scrap List'}
          {pathname === '/user/chat/scrapping' && 'Doc Reader'}
          {pathname === '/user/chat/scrap-reader' && 'Scrape Data'}
          {pathname === '/user/chat/articles' && 'Wisdom Articles'}
          {pathname === '/user/chat/featured' && 'Featured Scholars'}
          {pathname === `/user/chat/prompt/${id}` && 'Featured Contents'}
          {pathname === '/user/chat/inside' && 'Inside MuslimWisdom Content'}
          {pathname === '/user/chat/outside' && 'Wisdomgpt '}
        </Typography>
        {window.innerWidth < 600 &&
          <Fragment>
            <MuiBtn
              id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              className="p-0"
              aria-expanded={open ? 'true' : undefined}
              style={{ minWidth: "40px" }}
              onClick={(e) => { setAnchor(e.currentTarget) }}
            >
              {image === null ? <AccountCircleIcon className="text-white fs-2" />
                : <Avatar src={image} sx={{ height: 30, width: 30 }} />
              }
            </MuiBtn>
            <Menu
              sx={{ padding: 0 }}
              id="basic-menu"
              anchorEl={anchor}
              open={open}
              onClose={() => { setAnchor(null) }}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
            >
              <Stack>
                <MenuItem>
                  <Link to="/user/profile" className="a-link" >Profile </Link>
                </MenuItem>
                <MenuItem>
                  <Link to="/user/account" className="a-link">Plan & Billings</Link>
                </MenuItem>
                <hr className="dropdown-devider m-0" />
                <MenuItem className="a-link" onClick={logOut}>Logout {spinner === true && <ButtonSpinner />}</MenuItem>
              </Stack>
            </Menu>
          </Fragment>
        }
      </div>
      <Stack direction="row" spacing={3} className="justify-end">
        <div>
          {/* <Tooltip title="Gift" placement="left" arrow>
            <Button href="/gift" className="primary-blue-btn ff-lato me-2 text-center gift-btn" startIcon={<icons.GiftIcon_1 />}></Button>
          </Tooltip> */}
          <Button href="/membership" className="primary-blue-btn ff-lato me-2" startIcon={<CardMembershipIcon className="me-1" />}>Upgrade</Button>
          <Button className="primary-blue-btn ff-lato" startIcon={<TourIcon className="me-1" />} onClick={() => { StartUserTour() }}> Take a tour</Button>
          {window.innerWidth > 600 &&
            <Fragment>
              <MuiBtn
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                className="p-0"
                aria-expanded={open ? 'true' : undefined}
                style={{ minWidth: "40px" }}
                onClick={(e) => { setAnchor(e.currentTarget) }}
              >
                {image === null ? <AccountCircleIcon className="text-white fs-2" />
                  : <Avatar src={image} sx={{ height: 30, width: 30 }} />
                }
              </MuiBtn>
              <Menu
                sx={{ padding: 0 }}
                id="basic-menu"
                anchorEl={anchor}
                open={open}
                onClose={() => { setAnchor(null) }}
                MenuListProps={{
                  'aria-labelledby': 'basic-button',
                }}
              >
                <Stack>
                  <MenuItem>
                    <Link to="/user/profile" className="a-link" >Profile </Link>
                  </MenuItem>
                  <MenuItem>
                    <Link to="/user/account" className="a-link">Plan & Billings</Link>
                  </MenuItem>
                  <hr className="dropdown-devider m-0" />
                  <MenuItem className="a-link" onClick={logOut}>Logout {spinner === true && <ButtonSpinner />}</MenuItem>
                </Stack>
              </Menu>
            </Fragment>
          }
        </div>
      </Stack>
    </div>
  )
}

export default Header;