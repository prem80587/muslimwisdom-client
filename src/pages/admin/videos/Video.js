import { BASEURL, headers, checktoken } from '../../../utils/helper';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import { IconButton, Button, Tooltip } from '@mui/material';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import { Container, Card, Table } from 'react-bootstrap';
import Toaster from '../../../components/common/Toaster';
import { Avatar, Chip, Pagination } from '@mui/material';
import FileOpenIcon from '@mui/icons-material/FileOpen';
import Loader from '../../../components/common/Loader';
import { Fragment, useEffect, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import { Alert } from '@mui/material';
import swal from 'sweetalert';
import axios from 'axios';

const Video = () => {
  const { page } = useParams()
  const navigate = useNavigate()
  const [videos, setVideos] = useState([])
  const [isLoad, setIsLoad] = useState(false)
  const [totalPage, setTotalPage] = useState(0)
  const [isLoader, setIsLoader] = useState(true)
  const [pagination, setPagination] = useState([])
  const [currentPage, setCurrentPage] = useState('')

  const ListVideo = (page) => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/video/list?page=${page}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setVideos(res.data.data)
        setTotalPage(res.data.pages)
        setCurrentPage(res.data.current)
        let updatePag = [];
        for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
        setPagination(updatePag);
      }
      setIsLoader(false);
    }).catch((err) => {
      checktoken(err);
      setVideos([])
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const DeleteVideo = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this video!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        setIsLoader(true);
        axios.delete(`${BASEURL}/admin/video/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
            page ? ListVideo(page) : ListVideo(1);
          }
          setIsLoader(false);
        }).catch((err) => {
          checktoken(err);
          setIsLoader(false);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your video is safe!") }
    });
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
    page ? ListVideo(page) : ListVideo(1);

    // eslint-disable-next-line
  }, [navigate])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Videos/audios/Docs List</Card.Title>
          <Button
            size="small"
            LinkComponent={Link}
            startIcon={<AddIcon />}
            to="/admin/videos/create"
            className="bg-green1-main hover:bg-green1-dark p-2 text-white">add content</Button>
        </Card.Header>
        <Card.Body>
          {
            videos.length > 0 ? <Fragment>
              <div className="d-block table-responsive">
                <Table striped bordered hover className="m-0 custom-tbl">
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Thumbnail</th>
                      <th>Video</th>
                      <th>Preview</th>
                      <th>Name</th>
                      <th>Series</th>
                      <th>Season</th>
                      <th>Episode</th>
                      <th>Category</th>
                      <th>Topics</th>
                      <th>Type</th>
                      <th>Created at</th>
                      <th>Author</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      videos.map((item, index) => {
                        return (
                          <tr key={index}>
                            <td>
                              {page > 1 ?
                                (10 * page) + (index - 9) : index + 1
                              }
                            </td>
                            <td>
                              <Avatar alt="img" src={item.thumbnail} />
                            </td>
                            <td>
                              {item.type === 'doc' && item.docs !== null ?
                                <Link to={`${item.docs}`} target='_blank' style={{ color: '#000' }}>
                                  <FileOpenIcon />
                                </Link>

                                : ''
                              }
                              {item.type === 'video' && item.video !== null ?
                                <Link type="button" onClick={() => { GetVideoUrl(item._id) }} style={{ color: '#000' }}>
                                  <VideoFileIcon />
                                </Link>

                                : ''
                              }
                              {item.type === 'audio' && item.audio !== null ?
                                <Link to={`${item.audio}`} target='_blank' style={{ color: '#000' }}>
                                  <AudiotrackIcon />
                                </Link> : ''
                              }
                            </td>
                            <td>
                              {(item.type === 'video' && item.preview !== null) &&
                                <Link to={`${item.preview}`} target='_blank' style={{ color: '#000' }}>
                                  <VideoFileIcon />
                                </Link>
                              }
                            </td>
                            <td>{item.title?.length > 30 ? item.title?.slice(0, 30) + '...' : item.title}</td>
                            <td>{item?.seriesInfo && <Chip className="me-1" color='primary' label={item?.seriesInfo} />}</td>
                            <td>{item?.seasonInfo && <Chip className="me-1" color='primary' label={`Season ${item?.seasonInfo}`} />}</td>
                            <td>{item?.episode && <Chip className="me-1" color='primary' label={`Episode ${item?.episode}`} />}</td>
                            <td className="fw-bold">
                              {(item?.contents?.length > 0) &&
                                item?.contents.map((item, index) => (
                                  <Fragment key={index}>
                                    {
                                      item.type !== 'topics' &&
                                      <Chip className="me-1" color='primary' label={item?.category} />
                                    }
                                  </Fragment>
                                ))
                              }
                            </td>
                            <td className="fw-bold">
                              {(item?.contents?.length > 0) &&
                                item?.contents.map((item, index) => (
                                  <Fragment key={index}>
                                    {
                                      item.type === 'topics' &&
                                      <Chip className="me-1" color='primary' label={item?.category} />
                                    }
                                  </Fragment>
                                ))
                              }
                            </td>
                            <td className="fw-bold">
                              {item.type === 'video' &&
                                <Chip color='primary' label={item.type} />
                              }
                              {item.type === 'audio' &&
                                <Chip color='success' label={item.type} />
                              }
                              {item.type === 'doc' &&
                                <Chip color='success' label={item.type + 's'} />
                              }
                              {item.type === 'series' &&
                                <Chip sx={{ bgcolor: 'secondary.main' }} label={item.type} className="text-white" />
                              }
                            </td>
                            <td>{new Date(item.createdAt).toDateString()}</td>
                            <td>{item?.authorInfo?.name}</td>
                            <td>
                              <Tooltip title="Edit Video Information" placement="bottom-start" arrow>
                                <IconButton LinkComponent={Link} to={`/admin/${item.type === 'series' ? 'episods' : 'videos'}/edit/${item._id}`} size="small">
                                  <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                </IconButton>
                              </Tooltip>
                              {
                                (item.type !== 'series') &&
                                <Tooltip title="Add Assets/Edit Assets" className='me-1' placement="bottom-start" arrow>
                                  <IconButton LinkComponent={Link} to={`/admin/videos/assets/add/${item._id}`} size="small">
                                    <ControlPointIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                  </IconButton>
                                </Tooltip>
                              }
                              <Tooltip title="Delete Video" className='me-1' placement="bottom-start" arrow>
                                <IconButton size="small" onClick={() => { DeleteVideo(item._id) }}>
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
              {
                pagination.length > 1 &&
                <div className="d-flex align-items-center justify-content-center mt-3">
                  <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/videos/${value}`)} />
                </div>
              }
            </Fragment> :
              <Alert variant="filled" severity="error">
                Videos does not exist in our database!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container >
  )
}

export default Video;