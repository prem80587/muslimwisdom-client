import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import { Button, LinearProgress, IconButton, Stack } from '@mui/material';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, BASEURL, headers } from '../../../utils/helper';
import docImg from '../../../assets/images/pages/googledocs.jpeg'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { Card, Col, Container, Form } from 'react-bootstrap';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Fragment, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import { FiList } from "react-icons/fi";
import { Cookies } from 'react-cookie';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddVideoAssets = () => {
  const { id } = useParams()
  const cookies = new Cookies()
  const [type, setType] = useState('')
  const [isDoc, setIsDoc] = useState('')
  const [isVideo, setIsVideo] = useState('')
  const [isAudio, setIsAudeo] = useState('')
  const [progress, setProgress] = useState(0)
  const [isLoad, setIsLoad] = useState(false)
  const [isBanner, setIsBanner] = useState('')
  const [isPreview, setIsPreview] = useState('')
  const [isLoader, setIsLoader] = useState(true)
  const [contentType, setContentType] = useState('')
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
    const formData = new FormData();
    formData.append('docs', type === 'docs' ? file : '');
    formData.append('video', type === 'video' ? file : '');
    formData.append('audio', type === 'audio' ? file : '');
    formData.append('banner', type === 'banner' ? file : '');
    formData.append('preview', type === 'preview' ? file : '');
    formData.append('thumbnail', type === 'thumbnail' ? file : '');
    formData.append('duration', (type === 'video' || type === 'audio') ? duration : '');
    axios.put(`${BASEURL}/admin/video/asset/add/${id}`, formData, {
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
        VideoAssetList(id);
        toast.success(res.data.msg);
      }
    }).catch((err) => {
      setType('');
      setProgress(0);
      checktoken(err);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const VideoAssetList = (id) => {
    setIsDoc('')
    setIsVideo('')
    setIsAudeo('')
    setIsBanner('')
    setIsPreview('')
    setIsThumbnail('')
    axios.get(`${BASEURL}/admin/video/assets/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        // videoRef.current.value = '';
        res.data?.data?.docs && setIsDoc(res.data.data.docs)
        res.data?.data?.audio && setIsAudeo(res.data.data.audio)
        res.data?.data?.video && setIsVideo(res.data.data.video)
        res.data?.data?.type && setContentType(res.data.data.type)
        res.data?.data?.banner && setIsBanner(res.data.data.banner)
        res.data?.data?.preview && setIsPreview(res.data.data.preview)
        res.data?.data?.thumbnail && setIsThumbnail(res.data.data.thumbnail)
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

  const deleteFile = (id, file) => {
    axios.post(`${BASEURL}/admin/delete/file/`, { id: id, type: 'video', file: file }, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        toast.success(res.data.msg)
        VideoAssetList(id)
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

  const GetDocsUrl = (id) => {
    setIsLoad(true)
    axios.get(`${BASEURL}/admin/docs/url/${id}`, {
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

  const GetAudioUrl = (id) => {
    setIsLoad(true)
    axios.get(`${BASEURL}/admin/audio/url/${id}`, {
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
    VideoAssetList(id);

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Add Assets</Card.Title>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              to="/admin/videos"
              LinkComponent={Link}
              startIcon={<FiList />}
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >videos</Button>
            <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
          </Stack>
        </Card.Header>
        <Card.Body>
          <Col md={6} className='m-auto'>
            <Form.Group className="input-field mb-3">
              <Form.Select className="form-select custom-field text-capitalize" value={contentType} onChange={(e) => { setContentType(e.target.value); }}>
                <option>Select Type</option>
                <option value="video">video</option>
                <option value="audio">audio</option>
                <option value="doc">docs</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="input-field mb-3">
              <div className="file-input position-relative">
                <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { handleSubmit(e.target.files[0], 'thumbnail'); e.target.value = ''; }} />
                <label className="file-input__label" htmlFor="file-input">
                  <CloudUploadIcon />
                  <span>Upload thumbnail</span>
                </label>
              </div>
              {(progress > 0 && type === 'thumbnail') &&
                <div className="d-block">
                  <LinearProgress variant="determinate" value={progress} />
                  <span className='d-block'>Uploading in progress... {progress}%</span>
                </div>
              }
              {
                isThumbnail !== '' && <div className="d-block text-center border rounded p-2 position-relative my-3">
                  <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'thumbnail') }}>
                    <CloseIcon fontSize="inherit" />
                  </IconButton>
                  <img src={isThumbnail} alt="thumbnail" className="w-100" />
                </div>
              }
            </Form.Group>
            <Form.Group className="input-field mb-3">
              <div className="file-input position-relative">
                <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' value="" onChange={(e) => { handleSubmit(e.target.files[0], 'banner'); e.target.value = ''; }} />
                <label className="file-input__label" htmlFor="file-input">
                  <CloudUploadIcon />
                  <span>Upload banner</span>
                </label>
              </div>
              {(progress > 0 && type === 'banner') &&
                <div className="d-block">
                  <LinearProgress variant="determinate" value={progress} />
                  <span className='d-block'>Uploading in progress... {progress}%</span>
                </div>
              }
              {
                isBanner !== '' && <div className="d-block rounded border p-2 position-relative my-3">
                  <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'banner') }}>
                    <CloseIcon fontSize="inherit" />
                  </IconButton>
                  <img src={isBanner} alt="banner" className="w-100" />
                </div>
              }
            </Form.Group>
            {(contentType === 'video' || contentType === 'series') &&
              <Fragment>
                <Form.Group className="input-field mb-3">
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { handleSubmit(e.target.files[0], 'video'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload video</span>
                    </label>
                  </div>
                  {(progress > 0 && type === 'video') &&
                    <div className="d-block">
                      <LinearProgress variant="determinate" value={progress} />
                      <span className='d-block'>Uploading in progress... {progress}%</span>
                    </div>
                  }
                  {
                    isVideo !== '' && <div className="d-block border rounded p-2 position-relative my-3">
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'video') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <video controls width="100%" className="p-0">
                        <source src={isVideo} type="video/mp4" />
                        <source src={isVideo} type="video/ogg" />
                      </video>
                      <div className="position-absolute top-0 start-0 end-0 bottom-0 rounded d-flex align-items-center justify-content-center" >
                        <Button style={{ width: '60px', height: '60px', borderRadius: '50%' }} onClick={() => { GetVideoUrl(id) }}> {isLoad === true ? <ButtonSpinner /> : <PlayCircleOutlineIcon style={{ fontSize: '40px' }} />}</Button>
                      </div>
                    </div>
                  }
                </Form.Group>
                <Form.Group className="input-field mb-3">
                  <div className="file-input position-relative">
                    <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { handleSubmit(e.target.files[0], 'preview'); e.target.value = ''; }} />
                    <label className="file-input__label" htmlFor="file-input">
                      <CloudUploadIcon />
                      <span>Upload preview</span>
                    </label>
                  </div>
                  {(progress > 0 && type === 'preview') &&
                    <div className="d-block">
                      <LinearProgress variant="determinate" value={progress} />
                      <span className='d-block'>Uploading in progress... {progress}%</span>
                    </div>
                  }
                  {
                    isPreview !== '' && <div className="d-block border rounded p-2 position-relative my-3">
                      <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'preview') }}>
                        <CloseIcon fontSize="inherit" />
                      </IconButton>
                      <video controls width="100%">
                        <source src={isPreview} type="video/mp4" />
                        <source src={isPreview} type="video/ogg" />
                      </video>
                    </div>
                  }
                </Form.Group>
              </Fragment>
            }
            {contentType === 'audio' &&
              <Form.Group className="input-field mb-3">
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='audio/*' onChange={(e) => { handleVideo(e.target.files[0], 'audio'); e.target.value = ''; }} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload audio</span>
                  </label>
                </div>
                {(progress > 0 && type === 'audio') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isAudio !== '' && <div className="d-block border rounded p-2 py-3 position-relative my-3">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'audio') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <audio controls style={{ width: "100%" }}>
                      <source src={isAudio} type="video/mp3" />
                      <source src={isAudio} type="video/ogg" />
                      <source src={isAudio} type="video/mpeg" />
                    </audio>
                    <div className="position-absolute top-0 start-0 end-0 bottom-0 rounded d-flex align-items-center justify-content-center" >
                      <Button style={{ width: '60px', height: '60px', borderRadius: '50%' }} onClick={() => { GetAudioUrl(id) }}> {isLoad === true ? <ButtonSpinner /> : <PlayCircleOutlineIcon style={{ fontSize: '40px' }} />}</Button>
                    </div>
                  </div>
                }
              </Form.Group>
            }
            {contentType === 'doc' &&
              <Form.Group className="input-field mb-3">
                <div className="file-input position-relative">
                  <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='.doc,.docx,.pdf' onChange={(e) => { handleSubmit(e.target.files[0], 'docs'); e.target.value = ''; }} />
                  <label className="file-input__label" htmlFor="file-input">
                    <CloudUploadIcon />
                    <span>Upload docs</span>
                  </label>
                </div>
                {(progress > 0 && type === 'docs') &&
                  <div className="d-block">
                    <LinearProgress variant="determinate" value={progress} />
                    <span className='d-block'>Uploading in progress... {progress}%</span>
                  </div>
                }
                {
                  isDoc !== '' && <div className="d-block border rounded p-2 position-relative my-3 text-center">
                    <IconButton size="small" className="text-white position-absolute top-0 start-100 translate-middle bg-danger" onClick={() => { deleteFile(id, 'docs') }}>
                      <CloseIcon fontSize="inherit" />
                    </IconButton>
                    <a href="null" type="button" onClick={() => { GetDocsUrl(id) }}>
                      <img src={docImg} style={{ width: '200px' }} alt="doc" />
                    </a>
                  </div>
                }
              </Form.Group>
            }
          </Col>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AddVideoAssets;