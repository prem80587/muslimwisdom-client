import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Button } from '@mui/material';
import axios from 'axios'

const EditPrompt = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    setSpinner(true)
    e.preventDefault()
    const formData = { title, description }
    axios.put(`${BASEURL}/admin/prompt/update/${id}`, formData, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate('/admin/prompts');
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

  const PromptEdit = (id) => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/prompt/edit/${id}`, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        setTitle(res.data.data.title);
        setDescription(res.data.data.description);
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
    id && PromptEdit(id);

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster /><Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">edit featured content information</Card.Title>
          <Button
            size="small"
            LinkComponent={Link}
            startIcon={<ListIcon />}
            to="/admin/prompts"
            className="bg-green1-main hover:bg-green1-dark p-2 text-white"
          >featured contents</Button>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" encType='multipart/form-data' onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="title" className="custom-field" placeholder="Enter title" value={title} onChange={(e) => { setTitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col sm={12}>
                <Form.Group className="input-field mb-3">
                  <CKEditor
                    editor={ClassicEditor}
                    data={description}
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
                    onChange={(event, editor) => {
                      setDescription(editor?.getData())
                    }}
                  />
                </Form.Group>
              </Col>


              <Col sm={12}>
                <Form.Group className="input-field">
                  <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Submit {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default EditPrompt;