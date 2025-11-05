import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { BASEURL, checktoken, headers } from '../../../utils/helper';
import { Col, Container, Form, Card } from 'react-bootstrap';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { useNavigate, Link } from 'react-router-dom';
import { FiEyeOff, FiEye } from "react-icons/fi";
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import { Button } from '@mui/material';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddAdmin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [spinner, setSpinner] = useState(false);
  const [isLoader, setIsLoader] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = {
      email: email,
      lastname: lastName,
      password: password,
      firstname: firstName,
    }
    axios.post(`${BASEURL}/admin/create`, formData, {
      headers: headers()
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        navigate('/admin/list');
      }
    }).catch((err) => {
      checktoken(err)
      setSpinner(false);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    setTimeout(() => {
      setIsLoader(false)
    }, [])
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Create Admin</Card.Title>
          <div>
            <Button
              size="small"
              to="/admin/list"
              startIcon={<ListIcon />}
              LinkComponent={Link}
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >admins</Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Col md={4} className='m-auto'>
            <Form onSubmit={handleSubmit}>
              <Form.Group className='input-field'>
                <Form.Control type="text" name="fName" className="custom-field" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </Form.Group>
              <Form.Group className='input-field mt-3'>
                <Form.Control type="text" name="lName" className="custom-field" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </Form.Group>
              <Form.Group className='input-field mt-3'>
                <Form.Control type="email" name="email" placeholder="Enter email" className="custom-field" value={email} onChange={(e) => { setEmail(e.target.value) }} />
              </Form.Group>
              <Form.Group className="input-field position-relative mt-3">
                <Form.Control type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value) }} id="password" className="custom-field" placeholder="Enter Your Password" maxLength="15" autoComplete="off" />
                <span className="password-eyes position-absolute me-2" onClick={() => { setShowPassword(!showPassword) }}>
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </span>
              </Form.Group>

              <Form.Group className='mt-3'>
                <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Create admin {spinner === true && <ButtonSpinner />}</Button>
              </Form.Group>
            </Form>
          </Col>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddAdmin;