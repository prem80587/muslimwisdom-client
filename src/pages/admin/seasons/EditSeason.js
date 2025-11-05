import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, BASEURL, headers } from '../../../utils/helper';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Card, Col, Container, Form } from 'react-bootstrap';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const EditSeason = () => {
  const { id } = useParams()
  const cookies = new Cookies()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [series, setSeries] = useState('')
  const [trailer, setTrailer] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [serieslist, setSeriesList] = useState([])

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('series', series);
    formData.append('trailer', trailer);
    axios.put(`${BASEURL}/admin/season/update/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate(`/admin/series/${series}/seasons`);
      }
      setSpinner(false);
    }).catch((err) => {
      checktoken(err);
      setSpinner(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const ListSeries = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/dropdown/series`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSeriesList(res.data.data)
      }
      GetSeason(id);
    }).catch((err) => {
      checktoken(err);
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }
  const GetSeason = (id) => {
    axios.get(`${BASEURL}/admin/season/edit/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setName(res?.data?.data?.name ? res?.data?.data?.name : res?.data?.data?.title);
        setSeries(res.data.data.series);
      }
      setIsLoader(false);
    }).catch((err) => {
      checktoken(err);
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    ListSeries();
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Add Seasons</Card.Title>
          <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
        </Card.Header>
        <Card.Body>
          <Col md={6} className="m-auto">
            <Form onSubmit={handleSubmit}>
              <Form.Group className="input-field mb-3">
                <Form.Control className="custom-field" name="name" placeholder="Enter season name" value={name} onChange={(e) => { setName(e.target.value) }} />
              </Form.Group>
              <Form.Group className="input-field mb-3">
                <Form.Select className="form-select custom-field" name="series" value={series} onChange={(e) => { setSeries(e.target.value) }}>
                  <option>Select series</option>
                  {
                    serieslist.length > 0 && serieslist.map((item, index) => {
                      return (
                        <option key={index} value={item._id}>{item.title}</option>
                      )
                    })
                  }
                </Form.Select>
              </Form.Group>
              <Form.Group className="input-field">
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { setTrailer(e.target.files[0]); e.target.value = ''; }} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload trailer</span>
                  </label>
                </div>
                {
                  (trailer !== '' && trailer !== null) && <div className="d-block rounded border p-2 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setTrailer('') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <video className="w-100" height="240" controls>
                      <source src={typeof trailer === 'string' ? trailer : URL.createObjectURL(trailer)} type="video/mp4" />
                      <source src={typeof trailer === 'string' ? trailer : URL.createObjectURL(trailer)} type="video/ogg" />
                    </video>
                  </div>
                }
              </Form.Group>
              <Form.Group className="input-field">
                <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white"> submit {spinner === true && <ButtonSpinner />}</Button>
              </Form.Group>
            </Form>
          </Col>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default EditSeason;