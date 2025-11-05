import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, BASEURL, headers } from '../../../utils/helper';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Card, Col, Container, Form } from 'react-bootstrap';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Link, useNavigate } from 'react-router-dom';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import Select from "react-dropdown-select";
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddCategory = () => {
  const cookies = new Cookies()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [image, setImage] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('')
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [categories, setCategories] = useState([])

  const ListCategory = (type) => {
    axios.get(`${BASEURL}/admin/category/type/${type}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        const items = res?.data?.data.filter((item) => item.name !== 'new')
        setCategories(items)
      }
    }).catch((err) => {
      checktoken(err);
      setCategories([])
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const handleChangeImage = (e) => {
    setImage(e.target.files[0]);
    e.target.value = '';
  }

  const handleSubmit = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('type', type);
    formData.append('image', image);
    formData.append('subtitle', subtitle);
    formData.append('category', category);
    axios.post(`${BASEURL}/admin/category/create`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate('/admin/categories');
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

  useEffect(() => {
    setIsLoader(false)
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">add category information</Card.Title>
          <Button
            size="small"
            LinkComponent={Link}
            to="/admin/categories"
            startIcon={<ListIcon />}
            className="bg-green1-main hover:bg-green1-dark p-2 text-white"
          >category list</Button>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" onSubmit={handleSubmit} encType='multipart/form-data'>
            <Col md={6} lg={5} className='m-auto'>
              <Form.Group className="input-field mb-3">
                <Form.Control type="text" name="text" className="custom-field" placeholder="Enter category name" value={name} onChange={(e) => { setName(e.target.value) }} />
              </Form.Group>
              <Form.Group className="input-field mb-3">
                <Form.Select className="form-select custom-field capitalize" value={type} onChange={(e) => { setType(e.target.value); ListCategory(e.target.value) }}>
                  <option>Select category type</option>
                  <option value="series">series</option>
                  <option value="videos">videos/audio/documents</option>
                  <option value="article">Blog</option>
                  <option value="topics">Topic</option>
                  <option value="scholars">Scholars</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="input-field mb-3">
                <Form.Control type="text" name="text" className="custom-field" placeholder="Enter category subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
              </Form.Group>
              <Form.Group className="input-field mb-3">
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={handleChangeImage} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload banner</span>
                  </label>
                </div>
                {
                  image !== '' &&
                  <div className="d-block border rounded p-2 mt-3 position-relative">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setImage('') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <img src={URL.createObjectURL(image)} alt="img" className='w-100' />
                  </div>
                }
              </Form.Group>

              <Form.Group className="input-field mb-3">
                <Select
                  options={categories}
                  searchable={true}
                  placeholder="Select Parent Category"
                  labelField="name"
                  valueField="_id"
                  onChange={(value) => { setCategory(value.map(({ _id }) => _id)[0]) }} className="multiselect-dropdown" />
              </Form.Group>
              <Form.Group className="input-field">
                <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Submit {spinner === true && <ButtonSpinner />}</Button>
              </Form.Group>
            </Col>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddCategory;