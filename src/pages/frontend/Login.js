import { Button as MuiButton, Dialog, DialogActions, DialogContent, DialogTitle, Divider } from '@mui/material';
import { Row, Col, Container, Form, Button, Modal, Spinner } from 'react-bootstrap';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import ButtonSpinner from '../../components/frontend/ButtonSpinner';
import { googleLogout, useGoogleLogin } from '@react-oauth/google';
import { BASEURL, checktoken, headers } from '../../utils/helper';
import { addMessage } from '../../redux/slices/MessageSlice';
import TermsPopup from '../../components/common/TermsPopup';
import GoogleImg from '../../assets/images/google.png';
import Toaster from '../../components/common/Toaster';
import { Fragment, useEffect, useState } from 'react';
import { FiEyeOff, FiEye } from "react-icons/fi";
import { useDispatch } from 'react-redux';
import OtpInput from 'react-otp-input';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios';

const options = [
  { value: "friends", text: "Friends" },
  { value: "youtube", text: "YouTube Channel" },
  { value: "insta-page", text: "Instagram Channel" },
  { value: "insta-ad", text: "Instagram Ads" },
  { value: "on-internet", text: "Searching Net" },
  { value: "other", text: "Other" },
]

function Login() {
  const cookies = new Cookies();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [otp, setOtp] = useState('');
  const [email, setEmail] = useState('');
  const [gUser, setGuser] = useState({});
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [modal, setModal] = useState(false);
  const [password, setPassword] = useState('');
  const [spinner, setSpinner] = useState(false);
  const [knowAbout, setKnowAbout] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [roundSpinner, setRoundSpinner] = useState(false);
  // eslint-disable-next-line
  const [searchParam, setSearchParams] = useSearchParams()
  const redirection = searchParam.get("redirectTo")
  const priceid = searchParam.get("priceid")

  const handleClose = (e) => {
    setOtp('');
    setModal(false);
  }

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => { callfun(codeResponse.access_token) },
    onError: (error) => console.log('Login Failed:', error)
  });

  const logOut = () => {
    googleLogout();
    cookies.remove('auth', { path: '/' });
    cookies.remove('workspaceauth', { path: '/' });
    localStorage.clear();
    navigate('/');
  };

  const callfun = async (token) => {
    await new Promise(resolve => {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', `https://www.googleapis.com/oauth2/v3/userinfo`);
      xhr.setRequestHeader('Authorization', `Bearer ${token}`)
      xhr.onload = function () {
        if (this.status >= 200 && this.status < 300) {
          goLogn(this.responseText);
          resolve(JSON.parse(this.responseText));
        } else {
          resolve({ err: '404' });
        }
      };
      xhr.send();
    });
  }

  const goLogn = (data) => {
    setSpinner(true);
    axios.post(`${BASEURL}/google/signup`, data, {
      withCredentials: true,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      }
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        if (res.data.role === 'user') {
          if (res.data?.authuser?.where === null) {
            setGuser(res.data?.authuser)
            setOpen1(true)
          } else {
            setOpen(true)
          }
          // navigate('/user', { state: "Login" });
        } else {
          cookies.remove('auth', { path: '/' });
          toast.error(res.data.error);
          navigate('/login');
        }
      } else {
        toast.error(res.data.message);
      }
    }).catch((err) => { setSpinner(false) })
  }

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = { email: email, password: password }
    axios.post(`${BASEURL}/login`, formData, {
      withCredentials: true,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' }
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        cookies.set('auth', res.data.token, { path: '/' });
        if (redirection) {
          navigate(`/${redirection}`)
        } else if (priceid) {
          CreatePaymentLink(priceid)
          // navigate(`/${redirection}`)
        } else {
          setOpen(true)
        }
      }
      if (res.data.success === false) {
        cookies.remove('auth', { path: '/' });
        toast.error(res.data.error);
      }
    }).catch((err) => {
      setSpinner(false);
      if (err.response.data?.status === 'email') {
        setModal(true);
        setEmail(err?.response?.data?.email);
      }
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const VerifyUserEmail = (otp) => {
    setRoundSpinner(true);
    const FormData = { otp: otp, email: email, password: password, };
    axios.post(`${BASEURL}/verify/email`, FormData).then((res) => {
      if (res.data.success === true) {
        if (res.data.role === 'user') {
          cookies.set('auth', res.data.token, { path: '/' });
          window.location.assign(`${window.location.origin}/user`)
          // navigate('/user', { state: "Login" });
        } else {
          toast.error("Unable to login Please try again!");
          cookies.remove('auth', { path: '/' });
          navigate('/login');
        }
      } else {
        toast.error(res.data.message);
      }
      setRoundSpinner(false);
    }).catch((err) => {
      setRoundSpinner(false);
      if (err.response !== undefined) {
        if (err.response.data.error !== undefined) {
          toast.error(err.response.data.error);
        }
      }
    })
  }

  const updateAbout = () => {
    axios.put(`${BASEURL}/user/update/info/${gUser?._id}`, { ...gUser, where: knowAbout }, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      setOpen1(false)
      if (res?.data?.success === true) {
        toast.success(res.data.msg);
      }
      setOpen(true)
    }).catch((err) => {
      setOpen1(false)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const CreatePaymentLink = (id) => {
    axios.post(`${BASEURL}/admin/create/payment`, { id: id }, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        dispatch(addMessage({ msg: 'You all are set!' }))
        window.location.replace(res.data.data.url);
      }
    }).catch((err) => {
      checktoken(err)
    })
  }

  useEffect(() => {
    if (cookies.get('auth')) {
      if (redirection) {
        navigate(`/${redirection}`)
      } else {
        navigate('/user');
      }
    } else {
      const msg = localStorage.getItem('logmsg');
      if (msg !== 'null' || msg !== 'undefined') {
        toast.error(msg);
        localStorage.clear();
      }
    }

    // eslint-disable-next-line
  }, [])


  return (
    <Fragment>
      <section className="section-wrapper form-sec py-10 border-t-[1px] border-border">
        <Container>
          <Toaster />
          <Modal show={modal} onHide={handleClose} className="Otp-modal">
            <Modal.Body className='p-4 border-0 rounded-0'>
              <h2 className='text-center mb-4 purple-color'>
                <img src="https://storage.googleapis.com/wisdom-frontend-bucket/logo.png" width="60" height={'60px'} style={{ borderRadius: '50%' }} alt="img" />
              </h2>
              <h5 className='text-center'>Please enter the code sent to</h5>
              <h5 className='text-center mb-5 fw-bold' style={{ color: '#000' }}>{email}</h5>
              <OtpInput
                containerStyle="otp-parent justify-content-between mb-5"
                value={otp}
                onInput={(e) => { console.log(otp) }}
                onChange={(value) => { setOtp(value); value.length === 6 && VerifyUserEmail(value) }}
                numInputs={6}
                renderSeparator={<span> </span>}
                renderInput={(props) => <input {...props} />}
              />
              <Form.Control type="hidden" name="email" value={email} />
              <Form.Control type='hidden' name="password" placeholder="Password" value={password} />
              {
                roundSpinner === true &&
                <div className='mb-5 text-center purple-color'><Spinner animation="border" /></div>
              }
            </Modal.Body>
          </Modal>
          <Row>
            <Col md={6} lg={4} className="form-wrapper form-box">
              <h2 className="text-center mb-4">Login to your account</h2>
              <div className="social-login-btn d-flex mb-3 justify-content-center">
                {cookies.get('auth') === undefined ?
                  <Button className="btn google-login-btn" onClick={() => login()}> <img alt="g-img" className="me-2" src={GoogleImg} style={{ width: '30px' }} />Sign in with Google </Button> : <Button onClick={logOut} className="btn google-login-btn"> Logout</Button>
                }
              </div>
              <div className='d-block text-center mb-3' style={{ fontWeight: "600" }}>Or</div>
              <Form className="mb-3" onSubmit={handleSubmit}>
                <Form.Group className="input-field">
                  <Form.Control type="email" name="email" className="custom-field" placeholder="Enter Your Email" value={email} onChange={(e) => { setEmail(e.target.value) }} />
                </Form.Group>
                <Form.Group className="input-field position-relative">
                  <Form.Control type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value) }} id="password" className="custom-field" placeholder="Enter Your Password" maxLength="15" autoComplete="off" />
                  <span className="password-eyes position-absolute me-2" onClick={() => { setShowPassword(!showPassword) }}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </Form.Group>
                <Form.Group className="form-btn">
                  <Link to="/forgot-password" className="link-text forget-text">Forgot password?</Link>
                  <Button type="submit" className="primary-btn-1 text-uppercase w-100">Login {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
                <p className="text-center mt-2">Don't have an account? <Link to={`${priceid ? '/signup?priceid=' + priceid : '/signup'}`} className="link-text">Sign Up</Link></p>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <TermsPopup open={open} agreeFun={() => {
        setOpen(false)
        window.location.assign(`${window.location.origin}/user`)
        // navigate('/user', { state: "Login" });
        window.location.reload()
      }} disagreFun={logOut} />

      <Dialog
        open={open1}
        maxWidth={'sm'}
        fullWidth
      >
        <DialogTitle>How did you know about us?</DialogTitle>
        <Divider style={{ borderColor: "black" }} />
        <DialogContent>
          {options?.map((item, i) => (
            <Form.Check
              key={`item-${i}`}
              name="page"
              type="radio"
              value={item?.value}
              label={item?.text}
              id={`radio-${i + 1}`}
              onChange={(e) => {
                setKnowAbout(e.target.value)
              }}
            />
          ))
          }
        </DialogContent>
        <DialogActions>
          {knowAbout ?
            <MuiButton className="bg-primary-light hover:bg-primary-main text-white" onClick={updateAbout}>Ok</MuiButton> :
            <MuiButton className="bg-slate-400 text-white" disabled>Ok</MuiButton>
          }
        </DialogActions>
      </Dialog>
    </Fragment>
  )
}

export default Login
