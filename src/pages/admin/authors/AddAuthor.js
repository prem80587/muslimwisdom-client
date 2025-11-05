import { BASEURL, checktoken, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Col, Container, Form, Card, Row } from 'react-bootstrap';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { useNavigate, Link } from 'react-router-dom';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import { Button } from '@mui/material';
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddAuthor = () => {
  const cookies = new Cookies()
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [about, setAbout] = useState('')
  const [image, setImage] = useState('')
  const [spinner, setSpinner] = useState(false);
  const [isLoader, setIsLoader] = useState(true);

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', image);
    formData.append('about', about);
    axios.post(`${BASEURL}/admin/authors/create`, formData, {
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
          <Card.Title className="my-2">Create Author</Card.Title>
          <div>
            <Button
              size="small"
              to="/admin/authors"
              LinkComponent={Link}
              startIcon={<ListIcon />}
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >Authors</Button>
          </div>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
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
              <Col md={12}>

                <Form.Group className='mt-3'>
                  <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Create author {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddAuthor;