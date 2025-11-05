import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { checktoken, BASEURL } from '../../../utils/helper';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Link, useNavigate } from 'react-router-dom';
import ListIcon from '@mui/icons-material/List';
import { useEffect, useState } from 'react';
import { Button } from '@mui/material';
import { toast } from 'react-toastify';
import { Cookies } from 'react-cookie';
import axios from 'axios'

const AddHomeVideo = () => {
    const cookies = new Cookies()
    const navigate = useNavigate()
    const [video, setVideo] = useState('')
    const [spinner, setSpinner] = useState(false)
    const [thumbnail, setThumbnail] = useState('')
    const [isLoader, setIsLoader] = useState(true)

    const handleSubmit = (e) => {
        setSpinner(true)
        e.preventDefault()
        const formData = new FormData();
        formData.append('video', video);
        formData.append('thumbnail', thumbnail);
        axios.post(`${BASEURL}/admin/upload/content`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${cookies.get('auth')}`,
            },
        }).then((res) => {
            if (res?.data?.success === true) {
                navigate('/admin/homevideos');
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
                    <Card.Title className="my-2">Add Videos</Card.Title>
                    <Button
                        size="small"
                        LinkComponent={Link}
                        to="/admin/homevideos"
                        startIcon={<ListIcon />}
                        className="bg-green1-main hover:bg-green1-dark p-2 text-white"
                    >home videos</Button>
                </Card.Header>
                <Card.Body>
                    <Form encType='multipart/form-data' onSubmit={handleSubmit}>
                        <Col sm={6} className='m-auto'>
                            <Row>
                                <Col md={12}>
                                    <Form.Group className="input-field mb-2 d-flex">
                                        <div className="file-input position-relative w-100">
                                            <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='image/jpg, image/jpeg, image/png' onChange={(e) => { setThumbnail(e.target.files[0]); e.target.value = ''; }} />
                                            <label className="file-input__label" htmlFor="file-input">
                                                <CloudUploadIcon />
                                                <span>Upload thumbnail</span>
                                            </label>
                                        </div>
                                    </Form.Group>
                                    {
                                        thumbnail !== '' && <div className="d-block rounded border p-2 position-relative my-3">
                                            <img src={URL.createObjectURL(thumbnail)} alt="banner" className="w-100" />
                                        </div>
                                    }
                                </Col>
                                <Col md={12}>
                                    <Form.Group className="input-field mb-2 d-flex">
                                        <div className="file-input position-relative w-100">
                                            <input type="file" className="file-input__input start-0 end-0 top-0 bottom-0" accept='video/*' onChange={(e) => { setVideo(e.target.files[0]); e.target.value = ''; }} />
                                            <label className="file-input__label" htmlFor="file-input">
                                                <CloudUploadIcon />
                                                <span>Upload video</span>
                                            </label>
                                        </div>
                                    </Form.Group>
                                    {
                                        video !== '' && <div className="d-block rounded border p-2 position-relative my-3">
                                            <video controls style={{ width: "100%" }}>
                                                <source src={URL.createObjectURL(video)} type="video/mp4" />
                                            </video>
                                        </div>
                                    }

                                </Col>

                                <Col sm={12}>
                                    <Form.Group className="input-field">
                                        <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Submit {spinner === true && <ButtonSpinner />}</Button>
                                    </Form.Group>
                                </Col>
                            </Row>
                        </Col>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    )
}

export default AddHomeVideo;