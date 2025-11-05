import { Button, Alert, Avatar, Tooltip, IconButton } from '@mui/material';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import { checktoken, BASEURL, headers } from '../../../utils/helper';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Toaster from '../../../components/common/Toaster';
import { Card, Container, Table } from 'react-bootstrap';
import Loader from '../../../components/common/Loader';
import { Fragment, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import ListIcon from '@mui/icons-material/List';
import { toast } from 'react-toastify';
import swal from 'sweetalert';
import axios from 'axios'

const HomeVideo = () => {
    const [videos, setVideos] = useState([])
    const [isLoader, setIsLoader] = useState(true)

    const HomeVideosList = () => {
        setIsLoader(true)
        axios.get(`${BASEURL}/admin/content/list`, {
            headers: headers(),
        }).then((res) => {
            if (res?.data?.success === true) {
                setVideos(res.data.data)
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

    const DeleteHomeVideos = (id) => {
        swal({
            title: "Are you sure?",
            text: "Once deleted, you will not be able to recover this content!",
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then((willDelete) => {
            if (willDelete) {
                setIsLoader(true)
                axios.delete(`${BASEURL}/admin/content/delete/${id}`, {
                    headers: headers(),
                }).then((res) => {
                    if (res?.data?.success === true) {
                        HomeVideosList()
                    }
                }).catch((err) => {
                    checktoken(err);
                    setIsLoader(false);
                    if (err?.response?.data?.success === false) {
                        toast.error(err.response.data.error);
                    }
                })
            } else {
                swal("Content is safe!")
            }
        })

    }

    useEffect(() => {
        HomeVideosList()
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
                        to="/admin/create/homevideos"
                        startIcon={<ListIcon />}
                        className="bg-green1-main hover:bg-green1-dark p-2 text-white"
                    >add videos</Button>
                </Card.Header>
                <Card.Body>
                    {videos.length > 0 ?
                        <Fragment>
                            <div className="d-block table-responsive">
                                <Table striped bordered hover className="m-0 custom-tbl">
                                    <thead>
                                        <tr>
                                            <th>No.</th>
                                            <th>Thumbnail</th>
                                            <th>Created at</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            videos.map((item, index) => {
                                                return (
                                                    <tr key={`${item?._id}`}>
                                                        <td>{index + 1}</td>
                                                        <td>
                                                            <Avatar alt="img" src={item.thumbnail} />
                                                        </td>
                                                        <td>{new Date(item.createdAt).toDateString()}</td>
                                                        <td>
                                                            <Tooltip title="Delete" arrow placement="bottom-start">
                                                                <IconButton onClick={() => { DeleteHomeVideos(item._id) }} size="small" className="text-danger">
                                                                    <DeleteIcon className="text-red-600 hover:text-red-700" fontSize="inherit" />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </Table>
                            </div>

                            {/* {pagination.length > 1 &&
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/categories/${value}`)} />
                  </div>
                } */}
                        </Fragment>
                        :
                        <Alert variant="filled" severity="error">
                            Video content does not exist!
                        </Alert>}
                </Card.Body>
            </Card>
        </Container>
    )
}

export default HomeVideo;