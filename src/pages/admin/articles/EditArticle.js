import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import Select from 'react-dropdown-select';
import { toast } from 'react-toastify';
import { Cookies } from 'react-cookie';
import axios from 'axios'

const EditArticle = () => {
  const { id } = useParams()
  const cookies = new Cookies()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [banner, setBanner] = useState('')
  const [authors, setAuthors] = useState([])
  const [category, setCategory] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [thumbnail, setThumbnail] = useState('')
  const [authorVal, setAuthorVal] = useState({})
  const [isLoader, setIsLoader] = useState(true)
  const [description, setDescription] = useState('')
  const [categories, setCategories] = useState(false)

  const handleUpdate = (e) => {
    setSpinner(true)
    e.preventDefault()
    const formData = new FormData();
    formData.append('title', title);
    formData.append('banner', banner);
    formData.append('author', author);
    formData.append('category', category);
    formData.append('thumbnail', thumbnail);
    formData.append('description', description);
    axios.put(`${BASEURL}/admin/article/update/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate('/admin/articles');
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

  const GetArticle = () => {
    axios.get(`${BASEURL}/admin/article/list/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setTitle(res.data?.data?.title)
        setBanner(res.data?.data?.banner)
        setAuthor(res.data?.data?.author?._id)
        setCategory(res.data?.data?.category)
        setAuthorVal(res?.data?.data?.author)
        setThumbnail(res.data?.data?.thumbnail)
        setDescription(res.data?.data?.description)
      }
      setIsLoader(false)
    }).catch((err) => {
      checktoken(err);
      setIsLoader(false)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const ArticleListCategory = () => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/article/categories/list`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setCategories(res.data.data)
      }
      GetArticle();
    }).catch((err) => {
      checktoken(err);
      setIsLoader(false)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const AuthorList = () => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/authors`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setAuthors(res?.data?.data)
      }
      setIsLoader(false)
    }).catch((err) => {
      checktoken(err);
      setAuthors([])
      setIsLoader(false)
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const CreateAuthor = (item) => {
    // e.preventDefault();
    axios.post(`${BASEURL}/admin/authors/create`, { name: item.name }, {
      headers: headers(),
    }).then((res) => {
      setSpinner(false);
      if (res.data.success === true) {
        setAuthor(res.data.data._id);
      }
      AuthorList();
    }).catch((err) => {
      checktoken(err)
      setSpinner(false);
      if (err.response.data.error !== undefined) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    AuthorList();
    ArticleListCategory();

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">edit blog information</Card.Title>
          <Button
            size="small"
            LinkComponent={Link}
            to="/admin/articles"
            startIcon={<ListIcon />}
            className="bg-green1-main hover:bg-green1-dark p-2 text-white"
          >blogs</Button>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" encType='multipart/form-data' onSubmit={handleUpdate}>
            <Row>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="title" className="custom-field" placeholder="Enter title" value={title} onChange={(e) => { setTitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3 d-flex">
                  <div className="file-input position-relative w-100 me-1">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { setBanner(e.target.files[0]); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload banner</span>
                    </label>
                  </div>
                  <div className="file-input position-relative w-100 ms-1">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { setThumbnail(e.target.files[0]); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload thumbnail</span>
                    </label>
                  </div>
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
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Select className="form-select custom-field" name="category" value={category} onChange={(e) => { setCategory(e.target.value) }}>
                    <option>Select Category</option>
                    {
                      categories.length > 0 && categories.map((item, index) => {
                        if (item.type !== 'topics') {
                          return (
                            <option key={index} value={item._id}>{item.name}</option>
                          )
                        }
                      })
                    }
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Select
                    create
                    values={[authorVal]}
                    onCreateNew={(item) => {
                      CreateAuthor(item)
                    }}
                    options={authors}
                    searchable={true}
                    placeholder="Select Author"
                    labelField="name"
                    valueField="_id"
                    onChange={(value) => { setAuthor(value.map(({ _id }) => _id)[0]) }} className="multiselect-dropdown" />
                </Form.Group>
              </Col>
              <Row>
                {
                  (banner !== '') &&
                  <Col md={6}>
                    <small>Banner</small>
                    <div className='border rounded p-2 d-block position-relative'>
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setBanner('') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <img src={typeof banner === 'string' ? banner : URL.createObjectURL(banner)} alt="img" className='w-100' />
                    </div>
                  </Col>
                }
                {
                  (thumbnail !== '') &&
                  <Col md={6}>
                    <small>Thumbnail</small>
                    <div className='border rounded p-2 d-block position-relative'>
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setThumbnail('') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <img src={typeof thumbnail === 'string' ? thumbnail : URL.createObjectURL(thumbnail)} alt="img" className='w-100' />
                    </div>
                  </Col>
                }
              </Row>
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

export default EditArticle;