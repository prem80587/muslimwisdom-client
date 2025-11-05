import { Dialog, DialogActions, DialogContent, DialogTitle, Divider, Button as MuiButton } from '@mui/material';
import { Container, Col, Row, Form, Button, Modal, Spinner } from 'react-bootstrap';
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
import { Cookies } from 'react-cookie';
import OtpInput from 'react-otp-input';
import { toast } from 'react-toastify';
import axios from 'axios';


const Signup = () => {
  let [knowAbout, setKnowAbout] = useState("")
  let [gUser, setGUser] = useState({})
  // eslint-disable-next-line
  const cookies = new Cookies();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [otp, setOtp] = useState('');
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [where, setWhere] = useState('');
  const [email, setEmail] = useState('');
  const [open1, setOpen1] = useState(false);
  const [modal, setModal] = useState(false);
  const [password, setPassword] = useState('');
  const [lastName, setLastName] = useState('');
  const [spinner, setSpinner] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [roundSpinner, setRoundSpinner] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [searchParam, setSearchParams] = useSearchParams()
  const priceid = searchParam.get("priceid")
  const redirection = searchParam.get("redirectTo")

  const options = [
    { value: "friends", text: "Friends" },
    { value: "youtube", text: "YouTube Channel" },
    { value: "insta-page", text: "Instagram Channel" },
    { value: "insta-ad", text: "Instagram Ads" },
    { value: "on-internet", text: "Searching Net" },
    { value: "other", text: "Other" },
  ]

  const login = useGoogleLogin({
    onSuccess: (codeResponse) => { callfun(codeResponse.access_token) },
    onError: (error) => console.log('Login Failed:', error)
  });

  const handleClose = (e) => {
    setOtp('');
    setModal(false);
  }

  const logOut = () => {
    setUser(null);
    googleLogout();
    localStorage.clear();
    cookies.remove('auth', { path: '/' });
    navigate('/login');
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
      headers: { 'Content-Type': 'application/json' }
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        if (res.data.role === 'user') {
          cookies.set('auth', res.data.token, { path: '/' });
          setGUser(res.data?.user)
          setOpen1(true)
          // navigate('/user', { state: "Signup" });
        } else {
          toast.error("Unable to login Please try again!");
          cookies.remove('auth', { path: '/' });
          navigate('/login');
        }
      } else {
        toast.error(res.data.message);
      }
    }).catch((err) => { setSpinner(false) })
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSpinner(true);
    const formData = {
      email: email,
      where: where,
      lastname: lastName,
      password: password,
      firstname: firstName,
    }
    axios.post(`${BASEURL}/register`, formData, {
      withCredentials: true,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      }
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        toast.success(res.data.msg);
        setEmail(res?.data?.email);
        setModal(true)
      }
    }).catch((err) => {
      setSpinner(false);
      if (err?.response?.data?.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const VerifyUserEmail = (otp) => {
    setRoundSpinner(true);
    const FormData = { otp: otp, email: email, password: password };
    axios.post(`${BASEURL}/verify/email`, FormData).then((res) => {
      if (res.data.success === true) {
        if (res.data.role === 'user') {
          cookies.set('auth', res.data.token, { path: '/' });
          if (redirection) {
            navigate(`/${redirection}`)
          } else if (priceid) {
            CreatePaymentLink(priceid)
          } else {
            navigate('/user', { state: "Login" });
          }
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

  const resendOtp = () => {
    axios.post(`${BASEURL}/resend/email/verify`, { email })
      .then((res) => {
        if (res.data?.success === true) {
          toast.success(res.data?.msg)
        }
      }).catch((err) => {
        console.log(err);
      })
  }

  const disagreeFun = () => {
    setOpen(false)
    navigate("/")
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
      if (redirection) {
        navigate(`/${redirection}`)
      } else {
        navigate('/user', { state: "Login" });
      }
      // navigate('/user', { state: "Signup" });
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
  }, [cookies])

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
              <div className="text-center">
                <MuiButton onClick={resendOtp} className="text-gray-900 p-0 leading-[1]">Resend OTP</MuiButton>
              </div>
              <Form.Control type="hidden" name="email" value={email} />
              <Form.Control type='hidden' name="password" placeholder="Password" value={password} />
              {roundSpinner === true &&
                <div className='mb-5 text-center purple-color'><Spinner animation="border" /></div>
              }
            </Modal.Body>
          </Modal>
          <Row>
            <Col md={6} lg={4} className="form-wrapper form-box">
              <h2 className="text-center mb-4">Sign Up</h2>
              <div className="social-login-btn d-flex mb-3 justify-content-center">
                {user === null || cookies.get('auth') === undefined ?
                  <Button className="btn google-login-btn" onClick={() => login()}> <img alt="g-img" className="me-2" src={GoogleImg} style={{ width: '30px' }} />Sign in with Google </Button> : <Button onClick={logOut} className="btn google-login-btn"> Logout</Button>
                }
              </div>
              <div className='d-block text-center mb-3' style={{ fontWeight: "600" }}>Or</div>
              <Form className="mb-3" onSubmit={handleSubmit}>
                <Form.Group className="input-field">
                  <Form.Control type="text" name="fName" className="custom-field" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                </Form.Group>
                <Form.Group className="input-field">
                  <Form.Control type="text" name="lName" className="custom-field" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </Form.Group>
                <Form.Group className="input-field">
                  <Form.Control type="email" name="email" className="custom-field" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Form.Group>
                <Form.Group className="input-field position-relative">
                  <Form.Control type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value) }} id="password" className="custom-field" placeholder="Enter Your Password" maxLength="15" autoComplete="off" />
                  <span className="password-eyes position-absolute me-2" onClick={() => { setShowPassword(!showPassword) }}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </Form.Group>
                <Form.Group className="input-field">
                  <Form.Select style={{ color: "#595c5f" }} onChange={(e) => { setWhere(e.target.value) }}>
                    <option>How did you know about us?</option>
                    <option value="friends">Friends</option>
                    <option value="youtube">YouTube Channel</option>
                    <option value="insta-page">Instagram Channel</option>
                    <option value="insta-ad">Instagram Ads</option>
                    <option value="on-internet">Searching Net</option>
                    <option value="other">Others</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="form-btn">
                  <Button type="submit" className="primary-btn-1 w-100 text-uppercase">Sign Up
                    {spinner === true && <ButtonSpinner />}
                  </Button>
                </Form.Group>
                <p className="text-center mt-2">Already have an account? <Link to="/login" className="link-text">Sign In</Link></p>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <TermsPopup open={open} agreeFun={() => setOpen(false)} disagreFun={disagreeFun} />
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

export default Signup;