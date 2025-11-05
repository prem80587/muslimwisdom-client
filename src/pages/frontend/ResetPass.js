import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import ButtonSpinner from '../../components/frontend/ButtonSpinner';
import { Row, Col, Container, Form, Button } from 'react-bootstrap';
import Toaster from '../../components/common/Toaster';
import { Fragment, useEffect, useState } from 'react'
import { FiEyeOff, FiEye } from 'react-icons/fi'
import { BASEURL } from '../../utils/helper';
import { toast } from 'react-toastify';
import axios from 'axios';

function ResetPass() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [confPassword, setConfPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfPassword, setShowConfPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSpinner(true);
    let formData = {
      token: token,
      password: password,
      confirmpassword: confPassword
    }
    axios.post(`${BASEURL}/reset/password`, formData, {
      withCredentials: true,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' }
    }).then((res) => {
      if (res.data.success === true) {
        navigate('/login', { state: "reset-password" });
      }
      setSpinner(false);
    }).catch((err) => {
      setSpinner(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    params.get('token') ? setToken(params.get('token')) : setToken('');

    // eslint-disable-next-line
  }, [])

  return (
    <Fragment>
      <section className="section-wrapper form-sec py-10 border-t-[1px] border-border">
        <Container>
          <Row>
            <Toaster />
            <Col md={6} lg={5} className="form-wrapper form-box">
              <h2 className="text-center mb-4">Reset password?</h2>
              <p className="text-center">Enter a new password</p>
              <Form className="mb-3" onSubmit={handleSubmit}>
                <Form.Group className="input-field position-relative">
                  <Form.Control type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value) }} id="password" className="custom-field" placeholder="Enter Your Password" maxLength="15" autoComplete="off" />
                  <span className="password-eyes position-absolute me-2" onClick={() => { setShowPassword(!showPassword) }}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </Form.Group>
                <Form.Group className="input-field position-relative">
                  <Form.Control type={showConfPassword ? 'text' : 'password'} value={confPassword} onChange={(e) => { setConfPassword(e.target.value) }} id="conf-password" className="custom-field" placeholder="Confirm Password" maxLength="15" autoComplete="off" />
                  <span className="password-eyes position-absolute me-2" onClick={() => { setShowConfPassword(!showConfPassword) }}>
                    {showConfPassword ? <FiEyeOff /> : <FiEye />}
                  </span>
                </Form.Group>
                <Form.Group className="form-btn">
                  <Button type="submit" className="form-button">Reset Password {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
                <p className="text-center"><Link to="/login" className="link-text">Back to login</Link></p>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>
    </Fragment>
  )
}

export default ResetPass;