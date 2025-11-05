import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, headers, BASEURL } from '../../../utils/helper';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Card, Col, Container, Form } from 'react-bootstrap';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react';
import Select from "react-dropdown-select";
import { FiList } from "react-icons/fi";
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const EditCategory = () => {
  const { catid } = useParams()
  const cookies = new Cookies()
  const navigate = useNavigate()
  const [type, setType] = useState('')
  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [category, setCategory] = useState('')
  const [cateVal, setCateVal] = useState({})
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
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const EditCategory = (id) => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/category/edit/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setCateVal(res.data.data.category ?? '')
        ListCategory(res.data.data.type);
        setName(res?.data?.data?.name)
        setType(res.data.data.type ?? '')
        setImage(res.data.data.image ?? '')
        setSubtitle(res.data.data.subtitle ?? '')
        setCategory(res.data.data.category?._id ?? '')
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
    category && formData.append('category', category);
    axios.put(`${BASEURL}/admin/category/update/${catid}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        navigate(-1);
        // navigate('/admin/categories')
        toast.success(res.data.msg);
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
    if (catid !== null && catid !== undefined) {
      EditCategory(catid);
    }

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Edit Category information</Card.Title>
          <Button
            size="small"
            LinkComponent={Link}
            startIcon={<FiList />}
            to="/admin/categories"
            className="bg-green1-main hover:bg-green1-dark p-2 text-white"
          >category list</Button>
        </Card.Header>
        <Card.Body>
          <Form className="mb-3" onSubmit={handleSubmit} encType='multipart/form-data'>
            <Col md={6} lg={5} className='m-auto'>
              <Form.Group className="input-field mb-3">
                <Form.Control type="text" name="text" className="custom-field" placeholder="Enter name" value={name} onChange={(e) => { setName(e.target.value) }} />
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
                <Form.Control type="text" name="text" className="custom-field" placeholder="Enter subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
              </Form.Group>
              <Form.Group className="input-field mb-3">
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={handleChangeImage} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload banner</span>
                  </label>
                </div>
              </Form.Group>
              {
                image !== '' &&
                <div className="d-block border rounded p-2 my-4 position-relative">
                  <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { setImage('') }}>
                    <CloseIcon fontSize="inherit" />
                  </IconButton>
                  <img src={typeof image === 'string' ? image : URL.createObjectURL(image)} alt="img" className='w-100' />
                </div>
              }
              <Form.Group className="input-field mb-3">
                <Select
                  values={[cateVal]}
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

export default EditCategory;