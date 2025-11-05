import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import Multiselect from 'multiselect-react-dropdown';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import Select from "react-dropdown-select";
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddSeries = () => {
  const cookies = new Cookies()
  const navigate = useNavigate()
  const [topic, setTopic] = useState([])
  const [title, setTitle] = useState('')
  const [topics, setTopics] = useState([])
  const [author, setAuthor] = useState('')
  const [banner, setBanner] = useState('')
  const [authors, setAuthors] = useState([])
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState([])
  const [spinner, setSpinner] = useState(false)
  const [thumbnail, setThumbnail] = useState('')
  const [isLoader, setIsLoader] = useState(true)
  const [categories, setCategories] = useState([])
  const [description, setDescription] = useState('')
  const [langsubtitle, setLangSubtitle] = useState('')

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append('topic', topic);
    formData.append('title', title);
    formData.append('author', author);
    formData.append('banner', banner);
    formData.append('category', category);
    formData.append('subtitle', subtitle);
    formData.append('thumbnail', thumbnail);
    formData.append('description', description);
    axios.post(`${BASEURL}/admin/series/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate('/admin/series');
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

  const ListCategory = () => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/dropdown/categories`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        const items = res?.data?.data.filter((item) => item.keyword !== 'new')
        const mysticism = items.filter((item) => item.keyword !== 'mysticism')
        const mysticism2 = mysticism.filter((item) => item.keyword !== 'quaran')
        const mysticism3 = mysticism2.filter((item) => item.keyword !== 'islamic studies')
        const mysticism4 = mysticism3.filter((item) => item.keyword !== 'lifestyle and news')
        const categories = mysticism4.filter((item) => item.keyword !== 'personal learning coach')
        setCategories(categories ?? categories)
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

  const TopicCategoryList = () => {
    axios.get(`${BASEURL}/admin/topics/category/list`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setTopics(res.data.data)
      }
    }).catch((err) => {
      checktoken(err);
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
    ListCategory();
    AuthorList();
    TopicCategoryList();
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">add series information</Card.Title>
          <Button
            size="small"
            to="/admin/series"
            LinkComponent={Link}
            startIcon={<ListIcon />}
            className="bg-green1-main hover:bg-green1-dark p-2 text-white"
          >series</Button>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" encType='multipart/form-data' onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="title" className="custom-field" placeholder="Enter series title" value={title} onChange={(e) => { setTitle(e.target.value) }} />

                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Multiselect
                    displayValue="name"
                    groupBy="catName"
                    placeholder="Select Category"
                    onKeyPressFn={function noRefCheck() { }}
                    onRemove={(value) => { setCategory(value.map(({ _id }) => _id)) }}
                    onSearch={function noRefCheck() { }}
                    onSelect={(value) => { setCategory(value.map(({ _id }) => _id)) }}
                    options={categories}
                  />
                </Form.Group>
              </Col>
              <Col md={12}>
                <Form.Group className="input-field mb-3">
                  <Form.Control as="textarea" type="text" name="subtitle" className="custom-field" placeholder="Enter series subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col sm={12}>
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
                    data={description}
                    onChange={(event, editor) => {
                      setDescription(editor?.getData())
                    }}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Select name="langsubtitle" className="custom-field" value={langsubtitle} onChange={(e) => { setLangSubtitle(e.target.value) }}>
                    <option>Select Language Subtitle</option>
                    <option value="english">English</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Multiselect
                    displayValue="name"
                    placeholder="Select Topics"
                    onKeyPressFn={function noRefCheck() { }}
                    onRemove={(value) => { setTopic(value.map(({ _id }) => _id)) }}
                    onSearch={function noRefCheck() { }}
                    onSelect={(value) => { setTopic(value.map(({ _id }) => _id)) }}
                    options={topics}
                  />
                </Form.Group>
              </Col>
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Select
                    create
                    handleKeyDownFn={(e) => { }}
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
              <Col md={6} >
                <Form.Group className="input-field mb-3 d-flex justify-content-between">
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
              <Row>
                {
                  banner !== '' &&
                  <Col md={6}>
                    <small>Banner</small>
                    <div className="d-block border rounded p-2 mt-2 position-relative">
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setBanner('') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <img src={URL.createObjectURL(banner)} alt="img" className='w-100' />
                    </div>
                  </Col>
                }
                {
                  thumbnail !== '' &&
                  <Col md={6} >
                    <small>Thumbnail</small>
                    <div className="d-block border rounded p-2 mt-2 position-relative">
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setThumbnail('') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <img src={URL.createObjectURL(thumbnail)} alt="img" className='w-100' />
                    </div>
                  </Col>
                }
              </Row>

              <Col sm={12}>
                <Form.Group className="input-field mt-3">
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

export default AddSeries;