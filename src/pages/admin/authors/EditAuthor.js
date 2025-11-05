import { BASEURL, checktoken, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Col, Container, Form, Card, Row } from 'react-bootstrap';
import { useNavigate, Link, useParams } from 'react-router-dom';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const EditAuthor = () => {
  const { id } = useParams()
  const cookies = new Cookies()
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [about, setAbout] = useState('')
  const [image, setImage] = useState('')
  const [spinner, setSpinner] = useState(false);
  const [isLoader, setIsLoader] = useState(true);

  const handleUpdate = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', image);
    formData.append('about', about);
    axios.put(`${BASEURL}/admin/authors/update/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        navigate('/admin/authors');
      }
    }).catch((err) => {
      checktoken(err)
      setSpinner(false);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  const GetAuthor = (id) => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/authors/edit/${id}`, {
      headers: headers(),
    }).then((res) => {
      setIsLoader(false);
      if (res.data.success === true) {
        setName(res?.data?.data?.name ? res?.data?.data?.name : '')
        setImage(res?.data?.data?.image ? res?.data?.data?.image : '')
        setAbout(res?.data?.data?.about ? res?.data?.data?.about : '')
      }
    }).catch((err) => {
      checktoken(err)
      setIsLoader(false);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    GetAuthor(id)

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">update Author</Card.Title>
          <div>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<ListIcon />}
              to="/admin/authors"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >Authors</Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleUpdate}>
            <Row>
              <Col md={6}>
                <Form.Group className='input-field mb-3'>
                  <Form.Control type="text" name="lName" className="custom-field" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { setImage(e.target.files[0]); e.target.value = ''; }} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload image</span>
                  </label>
                </div>
              </Col>
              <Col md={12}>
                <Form.Group className="input-field mb-3">
                  <CKEditor
                    editor={ClassicEditor}
                    config={{
                      ckfinder: {
                        uploadUrl: UPLOAD_CKEDITOR_URL
                      },
                      mediaEmbed: {
                        previewsInData: true,
                        elementName: 'iframe',
                      },
                      link: {
                        addTargetToExternalLinks: true,
                      },
                      image: {
                        resizeUnit: 'px',
                        resizeOptions: [{
                          name: 'resizeImage:original',
                          value: null,
                          label: 'Original size'
                        },
                        {
                          name: 'resizeImage:50',
                          value: '50',
                          label: 'Medium size'
                        },
                        {
                          name: 'resizeImage:75',
                          value: '75',
                          label: 'Large size'
                        }]
                      },
                    }}
                    data={about}
                    onChange={(event, editor) => {
                      setAbout(editor?.getData())
                    }}
                  />
                </Form.Group>
              </Col>
              {
                (image !== "" && typeof image === 'string') ?
                  <Col md={6}>
                    <small>Image</small>
                    <div className='border rounded p-2 position-relative'>
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setImage('') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <img src={image} alt="img" className='w-100' />
                    </div> </Col> :
                  (image !== "" && typeof image === 'object') ?
                    <Col md={6}>
                      <small>Image</small>
                      <div className='border rounded p-2 position-relative'>
                        <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setImage('') }}>
                          <CloseIcon fontSize="inherit" />
                        </IconButton>
                        <img src={URL.createObjectURL(image)} alt="img" className='w-100' />
                      </div></Col>
                    : <Col md={6}>No author image!</Col>
              }
              <Col md={12}>
                <Form.Group className='mt-3'>
                  <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">update {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default EditAuthor;