import { Stack, Tooltip, Button, MenuItem, Menu, IconButton, Container, Drawer, Box, Typography, Avatar } from "@mui/material";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { headers, checktoken, BASEURL } from "../../utils/helper";
import { Fragment, useEffect, useMemo, useState } from "react";
import { NavDropdown, Nav, Navbar } from "react-bootstrap";
import { addAuth } from '../../redux/slices/AuthSlice';
import { useDispatch, useSelector } from "react-redux";
import ReportModal from "../common/ReportModal";
import { icons } from "../../assets/js/icons";
import { BsThreeDots } from "react-icons/bs";
import ButtonSpinner from "./ButtonSpinner";
import { Cookies } from "react-cookie";
import Search from "./Search";
import axios from "axios";

function Header() {
  let cookies = new Cookies();
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false)
  const [navMenu, setNavMenu] = useState([]);
  let isLogin = Boolean(cookies.get("auth"));
  const [spinner, setSpinner] = useState(false);
  const { data: trial } = useSelector((state) => state.IsTrialSlice);
  const { _id, role, image } = useSelector((state) => state.AuthSlice);
  let menus = useSelector((state) => state.DropDownSlice).filter(
    (item) => item.category === null
  );

  const [anchor, setAnchor] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const open = Boolean(anchor);
  // eslint-disable-next-line
  const [searchParam, setSearchParams] = useSearchParams()
  const redirection = searchParam.get("redirectTo")

  const logOut = (e) => {
    setSpinner(true);
    e.preventDefault();
    axios.post(`${BASEURL}/logout`, { id: _id }, {
      headers: headers(),
    }).then((res) => {
      if (res.data?.success === true) {
        cookies.remove("auth", { path: "/" });
        localStorage.clear();
        // navigate(res.data.redirect);
        dispatch(addAuth({}));
        window.location.assign(res.data.redirect)
      }
      setSpinner(false);
    }).catch((err) => {
      setSpinner(false);
      checktoken(err);
    });
  };

  const handleModalClose = () => {
    setModal(false)
  }

  useMemo(() => {
    return image;
  }, [image])

  useEffect(() => {
    setNavMenu(menus);
    //eslint-disable-next-line
  }, [navigate]);

  return (
    <div id="Header">
      <header>
        <ReportModal open={modal} handleClose={handleModalClose} />
        <div className="bg-primary-main py-2 text-white info-box">
          <Container>
            <Stack direction="row" spacing={2}>
              <IconButton className="flex lg:hidden text-white" onClick={() => { setDrawer(true) }}>{<icons.MuiMenu />}</IconButton>
              <div className="col position-relative">
                <Search />
              </div>
              {/* {isLogin &&
                <Tooltip title="Gift" placement="left" arrow>
                  <IconButton LinkComponent={Link} to="/gift" className="border-[2px] border-solid text-white bg-primary-main hover:bg-primary-main border-secondary-main md:flex hidden">{<icons.GiftIcon_1 />}</IconButton>
                </Tooltip>
              } */}
              <Button className="tracking-wider border-[2px] rounded-0 border-solid leading-[1] text-primary-main ff-lato self-center py-[8px] bg-secondary-main hover:bg-secondary-main border-secondary-main hidden md:flex normal-case" onClick={() => { setModal(true) }}>Get Credit</Button>
              <Button LinkComponent={Link} to="/membership" className="tracking-wider border-[2px] rounded-0 border-solid leading-[1] text-primary-main ff-lato self-center py-[8px] bg-secondary-main hover:bg-secondary-main border-secondary-main hidden md:flex normal-case">{
                !isLogin ? 'Get Started for Free' :
                  (trial?.isTrial === true) ?
                    'Upgrade' :
                    'Get Started for Free'
              }</Button>
              {isLogin ? (
                <Fragment>
                  <IconButton
                    className="p-0 text-white"
                    id="basic-button"
                    aria-controls={open ? "basic-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    onClick={(e) => {
                      setAnchor(e.currentTarget);
                    }}
                  >
                    <Avatar sx={{ width: 32, height: 32 }} src={image} />
                  </IconButton>
                  <Menu
                    id="basic-menu"
                    anchorEl={anchor}
                    open={open}
                    onClose={() => {
                      setAnchor(null);
                    }}
                    MenuListProps={{
                      "aria-labelledby": "basic-button",
                    }}
                  >
                    {(role === "admin" || role === "superadmin") && (
                      <Stack>
                        <MenuItem>
                          <Link to="/admin" className="a-link">
                            Dashboard
                          </Link>
                        </MenuItem>
                        <hr className="dropdown-devider m-0" />
                        <MenuItem className="a-link" onClick={logOut}>
                          Logout {spinner === true && <ButtonSpinner />}
                        </MenuItem>
                      </Stack>
                    )}
                    {role === "user" && (
                      <Stack>
                        <MenuItem>
                          <Link to="/user/profile" className="a-link">
                            Profile
                          </Link>
                        </MenuItem>
                        <MenuItem>
                          <Link to="/user/account" className="a-link">
                            My Account
                          </Link>
                        </MenuItem>
                        <MenuItem>
                          <Link to="/user/library" className="a-link">
                            My Library
                          </Link>
                        </MenuItem>
                        <hr className="dropdown-devider m-0" />
                        <MenuItem className="a-link" onClick={logOut}>
                          Logout {spinner === true && <ButtonSpinner />}
                        </MenuItem>
                      </Stack>
                    )}
                  </Menu>
                </Fragment>
              ) : (
                <Stack direction="row" spacing={2} className="lg:flex hidden">
                  <Button LinkComponent={Link} to="/login" className="tracking-wider border-[2px] rounded-0 border-solid leading-[1] text-primary-main ff-lato self-center py-[8px] bg-secondary-main hover:bg-secondary-main border-secondary-main hidden md:flex">Log In</Button>
                  {/* <Button LinkComponent={Link} to={`${redirection ? "/signup?redirectTo=" + redirection : "/signup"}`} className="tracking-wider border-[2px] rounded-0 border-solid leading-[1] text-primary-main ff-lato self-center py-[8px] bg-secondary-main hover:bg-secondary-main border-secondary-main hidden md:flex">sign up</Button> */}
                </Stack>
              )}
            </Stack>
          </Container>
        </div>

        <div className="header-main hidden lg:block">
          <Navbar className="custom-header-navbar">
            <Container>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="mx-auto align-items-center gap-[2px] md:gap-2">
                  <Navbar.Brand
                    as={Link}
                    className="p-0 m-0"
                    to="/"
                  >
                    <img
                      className="rounded-full header-logo h-full w-full object-cover aspect-square min-h-[30px] max-h-[50px] min-w-[30px] max-w-[50px]"
                      src='https://storage.googleapis.com/wisdom-frontend-bucket/logo.png'
                      alt="img"
                    />
                  </Navbar.Brand>
                  {(_id !== null && _id !== undefined) ? (
                    <a href="/user" className="nav-link">
                      Home
                    </a>
                  ) : (
                    <a href="/" className="nav-link">
                      Home
                    </a>
                  )}

                  {navMenu &&
                    navMenu.map((item, index) => (
                      <Fragment key={index}>
                        {(index <= 7 || index === 10) && (
                          <Fragment>
                            {item.status !== "publish" ? (
                              <a
                                key={index}
                                href={`/${item.slug}`}
                                className="nav-link"
                              >
                                {item.name}
                              </a>
                            ) : (
                              <NavDropdown
                                key={index}
                                title={item.name}
                                id={`dropdown-${index}`}
                              >
                                {item.subcategories.map((subItem, subIndex) => (
                                  <NavDropdown.Item
                                    key={subIndex}
                                    className="dropdown-item d-flex align-items-center justify-content-between"
                                    href={`/${subItem.slug}`}
                                  >
                                    {subItem.name} {(subItem.keyword === 'search quran' && <span className="tag-text">Beta</span>)}
                                  </NavDropdown.Item>
                                ))}
                              </NavDropdown>
                            )}
                          </Fragment>
                        )}
                      </Fragment>
                    ))}
                  {(isLogin === true) && (
                    <Tooltip
                      title="AI Research Centre"
                      componentsProps={{
                        tooltip: {
                          sx: {
                            bgcolor: '#003366',
                            '& .MuiTooltip-arrow': {
                              color: '#003366',
                            },
                          },
                        }
                      }}
                      placement="bottom" slotProps={{
                        popper: {
                          modifiers: [{ name: 'offset', options: { offset: [0, -14] } }],
                        },
                      }}>
                      <Button className="nav-link chat-link px-2" LinkComponent={Link} to="/user/chat/outside">Wisdom Chat</Button>
                    </Tooltip>
                  )}
                  <NavDropdown
                    as="li"
                    className="menu-item fs-3"
                    title={<BsThreeDots />}
                    id="dropdown-dot"
                  >
                    {navMenu.map((item, index) => (
                      <Fragment key={index}>
                        {index > 7 && index !== 10 && (
                          <Fragment>
                            {item.status !== "publish" ? (
                              <NavDropdown.Item
                                key={index}
                                href={`/${item.slug}`}
                              >
                                {item.name}
                              </NavDropdown.Item>
                            ) : (
                              <Fragment key={index}>
                                <h6 className="dropdown-item">{item.name}</h6>
                                {item.subcategories.map((subItem, subIndex) => (
                                  <NavDropdown.Item
                                    key={subIndex}
                                    className="sub-dropdown-item"
                                    href={`/${subItem.slug}`}
                                  >
                                    {subItem.name}
                                  </NavDropdown.Item>
                                ))}
                              </Fragment>
                            )}
                          </Fragment>
                        )}
                      </Fragment>
                    ))}
                  </NavDropdown>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </div>
      </header>

      <Drawer
        open={drawer}
        anchor="left"
        onClose={() => setDrawer(false)}
        className="block lg:hidden"
      >
        <Box className="flex gap-2 items-center p-[12px] bg-primary-light">
          <Button LinkComponent="a" href="/" className="text-white normal-case p-0">
            <img alt="logo" src='https://storage.googleapis.com/wisdom-frontend-bucket/logo.png' className="max-h-[40px] h-full w-full object-cover aspect-square rounded-full border-[2px] border-white p-[2px]" />
            <Typography component="span" className="ff-jost text-2xl font-semibold ps-2">Muslimwisdom</Typography>
          </Button>
          <IconButton className="text-white" onClick={() => { setDrawer(false) }}>{<icons.MuiLogout className="rotate-180" />}</IconButton>
        </Box>
        <Stack spacing={1} className="px-[12px] bg-primary-light h-full text-white overflow-auto">
          {isLogin &&
            <Tooltip
              title="AI Research Centre"
              componentsProps={{
                tooltip: {
                  sx: {
                    bgcolor: 'white',
                    color: '#003366',
                    '& .MuiTooltip-arrow': {
                      color: '#003366',
                    },
                  },
                }
              }}
              placement="bottom" slotProps={{
                popper: {
                  modifiers: [{ name: 'offset', options: { offset: [0, -14] } }],
                },
              }}>
              <Button className="chat-link font-medium ff-lato mt-2" LinkComponent={Link} to="/user/chat/outside">Wisdom Chat</Button>
            </Tooltip>
          }
          <Button LinkComponent={Link} to="/" className="p-[8px] text-base ff-lato normal-case justify-start text-white hover:bg-primary-main" onClick={() => { setDrawer(false) }}>Home</Button>
          {navMenu?.map((menu, i) => (
            <Fragment key={`item-${i}`}>
              {menu.status !== "publish" ?
                <a href={menu?.slug} className="p-[8px] border-transparent rounded-md text-white leading-[1] hover:bg-primary-main">{menu?.name}</a> :
                <NavDropdown
                  title={menu.name}
                  id={`dropdown-${i}`}
                  className="p-[8px] hover:bg-primary-main leading-[1] rounded-md"
                >
                  {menu.subcategories.map((item, index) => (
                    <NavDropdown.Item
                      key={index}
                      className="dropdown-item"
                      href={`/${item.slug}`}
                    >
                      {item.name}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              }
            </Fragment>
          ))
          }
          <Button className="bg-secondary-light font-medium hover:bg-secondary-main ff-lato text-primary-light" onClick={() => { setModal(true) }}>Get Gredit
          </Button>
          <Button LinkComponent={Link} to="/membership" className="bg-secondary-light font-medium hover:bg-secondary-main ff-lato text-primary-light" onClick={() => { setDrawer(false) }}>
            {!isLogin ? 'Get Started for Free' :
              (trial?.isTrial === true) ?
                'Upgrade' :
                'Get Started for Free'
            }
          </Button>
          {/* {isLogin &&
            <Button LinkComponent={Link} to="/gift" startIcon={<icons.GiftIcon_1 />} className="text-white justify-start flex md:hidden hover:bg-primary-main normal-case mb-2" onClick={() => { setDrawer(false) }}>Gift</Button>
          } */}
          {!isLogin &&
            <Stack direction="row" spacing={2} className="mb-2">
              <Button size="small" LinkComponent={Link} to="/login" className="w-100 bg-secondary-light font-medium hover:bg-secondary-main ff-lato text-primary-light" onClick={() => { setDrawer(false) }}>Log In</Button>
              {/* <Button size="small" LinkComponent={Link} to="/signup" className="w-50 bg-secondary-light font-medium hover:bg-secondary-main ff-lato text-primary-light" onClick={() => { setDrawer(false) }}>Sign Up</Button> */}
            </Stack>
          }
          {/* <Stack direction="row" spacing={1.5} className="mt-auto pb-[8px] items-center social-icons">
            <IconButton LinkComponent={Link} to="https://www.facebook.com/Muslimwisdom1" size="small" className="bg-white text-primary-dark">
              {icons.FacebookIcon_1}
            </IconButton>
            <IconButton LinkComponent={Link} to="https://twitter.com/canws_tech" size="small" className="bg-white text-primary-dark">
              {icons.TwitterIcon_1}
            </IconButton>
            <IconButton LinkComponent={Link} to="https://www.linkedin.com/company/canwstechnologies" size="small" className="bg-white text-primary-dark">
              {icons.LinkedinInIcon_1}
            </IconButton>
            <IconButton LinkComponent={Link} to="https://www.instagram.com/muslimwisdom1/" size="small" className="bg-white text-primary-dark">
              {icons.InstagramIcon_1}
            </IconButton>
          </Stack> */}
        </Stack>
      </Drawer>
    </div>
  );
}

export default Header;
