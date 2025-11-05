import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Button, Autocomplete, TextField, Stack } from '@mui/material';
import ArabicTagInput from '../../../components/admin/ArabicTagInput';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import EngTagInput from '../../../components/admin/EngTagInput';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import Multiselect from 'multiselect-react-dropdown';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { Link, useNavigate } from 'react-router-dom';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import Select from "react-dropdown-select";
import { toast } from 'react-toastify';
import axios from 'axios'

const AddVideo = () => {
  const navigate = useNavigate()
  const [topic, setTopic] = useState([])
  const [title, setTitle] = useState('')
  const [topics, setTopics] = useState([])
  const [videos, setVideos] = useState([])
  const [author, setAuthor] = useState('')
  const [subCat, setSubCat] = useState('')
  const [authors, setAuthors] = useState([])
  const [subCats, setSubCats] = useState([])
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState([])
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [arabictags, setArabicTags] = useState([])
  const [categories, setCategories] = useState([])
  const [englishtags, setEnglishTags] = useState([])
  const [description, setDescription] = useState('')
  const [critiques, setWatchCritiques] = useState([])
  const [langsubtitle, setLangSubtitle] = useState('')

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = {
      title: title,
      author: author,
      subCat: subCat,
      subtitle: subtitle,
      arabictags: arabictags,
      englishtags: englishtags,
      description: description,
      watchcritiques: critiques,
      langsubtitle: langsubtitle,
      topic: topic.length === 0 ? '' : topic,
      category: category.length === 0 ? '' : category,
    }
    axios.post(`${BASEURL}/admin/video/create`, formData, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate('/admin/videos');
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
        setCategories(!categories.length ? [] : categories)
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

  const checkCategores = (id) => {
    axios.get(`${BASEURL}/admin/subcategory/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSubCats(res?.data?.data)
      }
    }).catch((err) => {
      setSubCats([])
      checktoken(err);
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

  const SearchVideos = (value) => {
    if (value !== "") {
      axios.get(`${BASEURL}/admin/search/videos?text=${value}`, {
        headers: headers()
      }).then((res) => {
        if (res?.data?.success === true) {
          setVideos(res.data.data)
        }
      }).catch((err) => {
        checktoken(err);
        if (err?.response?.data?.success === false) {
          toast.error(err.response.data.error);
        }
      })
    }
    return videos
  }

  const selectedTags = (tags) => {
    setEnglishTags(tags)
  };

  const selectedArTags = (tags) => {
    setArabicTags(tags)
  };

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
          <Card.Title className="my-2">add Video/audio/Docs information</Card.Title>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              to="/admin/videos"
              LinkComponent={Link}
              startIcon={<ListIcon />}
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >videos/audios/docs</Button>
            <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
          </Stack>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" encType='multipart/form-data' onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="title" className="custom-field" placeholder="Enter title" value={title} onChange={(e) => { setTitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Multiselect
                    displayValue="name"
                    placeholder="Select Category"
                    groupBy="catName"
                    onKeyPressFn={function noRefCheck() { }}
                    onRemove={(value) => { setCategory(value.map(({ _id }) => _id)) }}
                    onSearch={function noRefCheck() { }}
                    onSelect={(value) => { setCategory(value.map(({ _id }) => _id)) }}
                    options={categories}
                  />
                </Form.Group>
              </Col>
              {
                subCats?.length > 0 && <Col md={6}>
                  <Form.Group className="input-field mb-3">
                    <Form.Select className="form-select custom-field" name="category" value={subCat} onChange={(e) => { setSubCat(e.target.value) }}>
                      <option>Select Category</option>
                      {
                        subCats.length > 0 && subCats.map((item, index) => {
                          return (
                            <option key={index} value={item._id}>{item.name}</option>
                          )
                        })
                      }
                    </Form.Select>
                  </Form.Group>
                </Col>
              }

              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Select name="langsubtitle" className="custom-field" value={langsubtitle} onChange={(e) => { setLangSubtitle(e.target.value) }}>
                    <option>Select language subtitle</option>
                    <option value="english">english</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="subtitle" className="custom-field" placeholder="Enter subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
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
              <Col md={6} className="mb-3">
                <Autocomplete
                  multiple
                  id="multiple-limit-tags"
                  options={videos}
                  getOptionLabel={(option) => option?.title ?? ""}
                  getOptionKey={(option) => option?._id}
                  sx={{ width: '500px' }}
                  onInputChange={(e) => { SearchVideos(e?.target?.value) }}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Select Watch Critiques Videos" />
                  )}
                  onChange={(_, val) => {
                    setWatchCritiques(val?.map((item, i) => item?._id))
                  }}
                />
              </Col>
              <Col md={6} className="mb-3">
                <EngTagInput selectedTags={selectedTags} />
              </Col>
              <Col md={6} className="mb-3">
                <ArabicTagInput selectedArTags={selectedArTags} />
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

export default AddVideo;