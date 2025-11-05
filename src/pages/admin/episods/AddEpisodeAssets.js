import { Button, styled, LinearProgress, IconButton, Stack } from '@mui/material';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, BASEURL, headers } from '../../../utils/helper';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Link, useParams } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react';
import { FiPlus } from "react-icons/fi";
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const VisuallyHiddenInput = styled('input')({
  left: 0,
  width: 1,
  height: 1,
  bottom: 0,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  position: 'absolute',
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
});

const AddEpisodeAssets = () => {
  const { id } = useParams()
  const cookies = new Cookies()
  const [type, setType] = useState('')
  const [season, setSeason] = useState('')
  const [isVideo, setIsVideo] = useState('')
  const [isLoad, setIsLoad] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isBanner, setIsBanner] = useState('')
  const [episodes, setEpisodes] = useState([])
  const [isPreview, setIsPreview] = useState('')
  const [episodeid, setEpisodeId] = useState('')
  const [isLoader, setIsLoader] = useState(true)
  const [isThumbnail, setIsThumbnail] = useState('')

  const handleVideo = (file, type) => {
    const reader = new FileReader();
    reader.onload = function () {
      const media = new Audio(reader.result);
      media.onloadedmetadata = function () {
        const duration = Math.floor(media.duration);
        return handleSubmit(file, type, duration);
      };
    };
    reader.readAsDataURL(file);
  }

  const handleSubmit = (file, type, duration) => {
    setType(type);
    if (episodeid === '') {
      toast.error('Please select any episode!')
      return false;
    }
    const formData = new FormData();
    formData.append('video', type === 'video' ? file : '');
    formData.append('banner', type === 'banner' ? file : '');
    formData.append('preview', type === 'preview' ? file : '');
    formData.append('duration', type === 'video' ? duration : '');
    formData.append('thumbnail', type === 'thumbnail' ? file : '');
    axios.put(`${BASEURL}/admin/episode/asset/add/${episodeid}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${cookies.get('auth')}`,
      },
      onUploadProgress: (progressEvent) => {
        const progress = (progressEvent.loaded / progressEvent.total) * 100;
        setProgress(Math.round(progress));
      },
    }).then((res) => {
      if (res?.data?.success === true) {
        setType('');
        setProgress(0);
        toast.success(res.data.msg);
      }
      VideoAssetList(episodeid)
    }).catch((err) => {
      setType('');
      setProgress(0);
      checktoken(err);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const EpisodeList = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/season/${id}/episodes`, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        setEpisodes(res.data.data);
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

  const VideoAssetList = (id) => {
    setIsVideo('')
    setIsBanner('')
    setIsPreview('')
    setIsThumbnail('')
    axios.get(`${BASEURL}/admin/video/assets/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        res.data?.data?.video && setIsVideo(res.data.data.video)
        res.data?.data?.banner && setIsBanner(res.data.data.banner)
        res.data?.data?.preview && setIsPreview(res.data.data.preview)
        res.data?.data?.thumbnail && setIsThumbnail(res.data.data.thumbnail)
      }
    }).catch((err) => {
      checktoken(err);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const deleteFile = (episodeid, file) => {
    axios.post(`${BASEURL}/admin/delete/file/`, { id: episodeid, type: 'video', file: file }, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        toast.success(res.data.msg)
        VideoAssetList(episodeid)
      }
    }).catch((err) => {
      checktoken(err);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const GetVideoUrl = (id) => {
    setIsLoad(true)
    axios.get(`${BASEURL}/admin/video/url/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        window.open(res.data.data, '_blank')
      }
      setIsLoad(false)
    }).catch((err) => {
      checktoken(err);
      setIsLoad(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  useEffect(() => {
    setSeason(id);
    EpisodeList(id);
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Add Episode</Card.Title>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<FiPlus />}
              to="/admin/episods/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >add episode</Button>
            <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
          </Stack>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={6} className="m-auto">
              <Form.Group className="input-field mb-3">
                <Form.Label>Select Category</Form.Label>
                <Form.Select className="form-select custom-field" name="episodeid" value={episodeid} onChange={(e) => { setEpisodeId(e.target.value); e.target.value !== '' && VideoAssetList(e.target.value) }}>
                  <option>Select episode</option>
                  {
                    episodes.length > 0 && episodes.map((item, index) => {
                      return (
                        <option key={index} value={item._id}>Episode {item.episode}</option>
                      )
                    })
                  }
                </Form.Select>
              </Form.Group>
              <Form.Group className="input-field mb-3">
                {episodeid === '' ?
                  <Button component="label" className="text-white w-100" startIcon={<CloudUploadIcon />} disabled> Upload thumbnail
                    <VisuallyHiddenInput type="file" />
                  </Button> :
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { handleSubmit(e.target.files[0], 'thumbnail'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload thumbnail</span>
                    </label>
                  </div>
                }
                {(progress > 0 && type === 'thumbnail') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isThumbnail !== '' && <div className="d-block text-center border rounded p-2 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(episodeid, 'thumbnail') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <img src={isThumbnail} alt="thumbnail" className="w-100" />
                  </div>
                }
              </Form.Group>
              <Form.Group className="input-field mb-3">
                {episodeid === '' ?
                  <Button component="label" className="text-white w-100" startIcon={<CloudUploadIcon />} disabled> Upload banner
                    <VisuallyHiddenInput type="file" />
                  </Button> :
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { handleSubmit(e.target.files[0], 'banner'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload banner</span>
                    </label>
                  </div>
                }
                {(progress > 0 && type === 'banner') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isBanner !== '' && <div className="d-block rounded border p-2 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(episodeid, 'banner') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <img src={isBanner} alt="banner" className="w-100" />
                  </div>
                }
              </Form.Group>
              <Form.Group className="input-field mb-3">
                {episodeid === '' ?
                  <Button component="label" className="text-white w-100" startIcon={<CloudUploadIcon />} disabled> Upload video
                    <VisuallyHiddenInput type="file" />
                  </Button> :
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { handleSubmit(e.target.files[0], 'video'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload video</span>
                    </label>
                  </div>
                }
                {(progress > 0 && type === 'video') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isVideo !== '' && <div className="d-block border rounded p-2 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(episodeid, 'video') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>

                    <video controls width="100%">
                      <source src={isVideo} type="video/mp4" />
                      <source src={isVideo} type="video/ogg" />
                    </video>
                    <div className="position-absolute top-0 start-0 end-0 bottom-0 rounded d-flex align-items-center justify-content-center" >
                      <Button style={{ width: '60px', height: '60px', borderRadius: '50%' }} onClick={() => { GetVideoUrl(episodeid) }}> {isLoad === true ? <ButtonSpinner /> : <PlayCircleOutlineIcon style={{ fontSize: '40px' }} />}</Button>
                    </div>
                  </div>
                }
              </Form.Group>
              <Form.Group className="input-field mb-3">
                {episodeid === '' ?
                  <Button component="label" className="text-white w-100" startIcon={<CloudUploadIcon />} disabled> Upload preview
                    <VisuallyHiddenInput type="file" />
                  </Button> :
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { handleSubmit(e.target.files[0], 'preview'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload preview</span>
                    </label>
                  </div>
                }
                {(progress > 0 && type === 'preview') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isPreview !== '' && <div className="d-block border rounded p-2 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(episodeid, 'preview') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <video controls width="100%">
                      <source src={isPreview} type="video/mp4" />
                      <source src={isPreview} type="video/ogg" />
                    </video>
                  </div>
                }
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddEpisodeAssets;