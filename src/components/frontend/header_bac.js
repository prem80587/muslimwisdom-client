import { Stack, Tooltip, Button, MenuItem, Menu, IconButton, Container } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { headers, checktoken, BASEURL } from "../../utils/helper";
import { NavDropdown, Nav, Navbar } from "react-bootstrap";
import { addAuth } from '../../redux/slices/AuthSlice';
import { useDispatch, useSelector } from "react-redux";
import { Fragment, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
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
  const [navMenu, setNavMenu] = useState([]);
  let isLogin = Boolean(cookies.get("auth"));
  const [spinner, setSpinner] = useState(false);
  const { _id, role } = useSelector((state) => state.AuthSlice);
  let menus = useSelector((state) => state.DropDownSlice).filter(
    (item) => item.category === null
  );

  const [anchor, setAnchor] = useState(null);
  const open = Boolean(anchor);

  const logOut = (e) => {
    setSpinner(true);
    e.preventDefault();
    axios.post(`${BASEURL}/logout`, { id: _id }, {
      headers: headers(),
    }).then((res) => {
      if (res.data?.success === true) {
        cookies.remove("auth", { path: "/" });
        localStorage.clear();
        navigate(res.data.redirect);
        dispatch(addAuth({}));
      }
      setSpinner(false);
    })
      .catch((err) => {
        setSpinner(false);
        checktoken(err);
      });
  };

  useEffect(() => {
    setNavMenu(menus);

    //eslint-disable-next-line
  }, [navigate]);

  return (
    <div id="Header">
      <header>
        <div className="header-top py-2 text-white info-box">
          <Container>
            <Stack direction="row" spacing={2}>
              <div className="col position-relative">
                <Search />
              </div>
              <Stack direction="row" spacing={1.5} className="hidden md:flex items-center social-icons">
                <div>Follow Us:</div>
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
              </Stack>
              <Button LinkComponent={Link} to="/subscriptions" className="tracking-wider border-[2px] rounded-0 border-solid text-white bg-primary-main hover:bg-primary-main border-secondary-main">SUBSCRIPTIONS</Button>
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
                  >{<AccountCircleIcon className="text-4xl" />}</IconButton>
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
                <Stack direction="row" spacing={2}>
                  <Link to="/login" className="primary-btn">
                    Log In
                  </Link>
                  <Link to="/signup" className="primary-btn">
                    Sign Up
                  </Link>
                </Stack>
              )}
            </Stack>
          </Container>
        </div>

        <div className="header-main">
          <Navbar expand="md" className="custom-header-navbar">
            <Container>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="mx-auto align-items-center gap-2">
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
                        {index === 5 && (
                          <Navbar.Brand
                            as={Link}
                            className="p-0 m-0"
                            to="/"
                            style={{ width: "60px", height: "60px" }}
                          >
                            <img
                              className="rounded-5 h-100 w-100 object-fit-cover"
                              src={logo}
                              alt="img"
                            />
                          </Navbar.Brand>
                        )}
                        {(index <= 6 || index === 10) && (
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
                                    className="dropdown-item"
                                    href={`/${subItem.slug}`}
                                  >
                                    {subItem.name}
                                  </NavDropdown.Item>
                                ))}
                              </NavDropdown>
                            )}
                          </Fragment>
                        )}
                      </Fragment>
                    ))}
                  {(isLogin === true) && (
                    // <a href="/user/chat/outside" className="nav-link p-0">
                    //   <img
                    //     className="object-fit-cover"
                    //     src={WisdomChat}
                    //     alt="img"
                    //     style={{ width: '75px' }}
                    //   />
                    // </a>
                    <Tooltip
                      title="AI Research Centre"
                      sx={{ backgroundColor: "black" }}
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
                        {index > 6 && (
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
    </div>
  );
}

export default Header;
