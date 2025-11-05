import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { IconButton, Button, Tooltip, Avatar, Stack } from '@mui/material';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VideoFileIcon from '@mui/icons-material/VideoFile';
import Toaster from '../../../components/common/Toaster';
import { Container, Card, Table } from 'react-bootstrap';
import Loader from '../../../components/common/Loader';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, useParams } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Alert } from '@mui/material';
import swal from 'sweetalert';
import axios from 'axios';

const Episods = () => {
  const { id } = useParams()
  const [episods, setEpisods] = useState([])
  const [isLoader, setIsLoader] = useState(true)

  const EpisodeList = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/season/${id}/episodes`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setEpisods(res.data.data)
      }
      setIsLoader(false);
    }).catch((err) => {
      checktoken(err);
      setEpisods([])
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const DeleteEpisode = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this episode!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios.delete(`${BASEURL}/admin/episode/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
          }
          EpisodeList();
        }).catch((err) => {
          checktoken(err);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your episode is safe!") }
    });
  }

  useEffect(() => {
    EpisodeList(id)

    // eslint-disable-next-line
  }, [])
  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">episode List</Card.Title>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<AddIcon />}
              to="/admin/episods/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >add episode</Button>
            <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon fontSize='small' className='me-2' /> back</Button>
          </Stack>
        </Card.Header>
        <Card.Body>
          {
            episods.length > 0 ? <div className="d-block table-responsive">
              <Table striped bordered hover className="m-0 custom-tbl">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Thumbnail</th>
                    <th>Video</th>
                    <th>Preview</th>
                    <th>Title</th>
                    <th>Episode</th>
                    <th>Season</th>
                    <th>Series</th>
                    <th>Created at</th>
                    <th>Author</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    episods.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>
                            <Avatar alt="img" src={item.thumbnail} />
                          </td>
                          <td>
                            {
                              item.video && <Tooltip title="View Video" arrow placement="top">
                                <Link target='_blank' to={`${item.video}`}>
                                  <IconButton size="small">
                                    <VideoFileIcon fontSize="inherit" />
                                  </IconButton>
                                </Link>
                              </Tooltip>
                            }
                          </td>
                          <td>
                            {
                              item.preview && <Tooltip title="Preview Video" arrow placement="top">
                                <Link target='_blank' to={`${item.preview}`}>
                                  <IconButton size="small">
                                    <VideoFileIcon fontSize="inherit" />
                                  </IconButton>
                                </Link>
                              </Tooltip>
                            }
                          </td>
                          <td> {item.title}</td>
                          <td className="fw-bold">Episode {item.episode}</td>
                          <td className="fw-bold">Season {item.season?.title}</td>
                          <td className="fw-bold">
                            {item?.series?.title ? item?.series?.title : '--'}
                          </td>
                          <td>{new Date(item.createdAt).toDateString()}</td>
                          <td>{item?.author?.firstname} {item?.author?.lastname}</td>
                          <td>
                            <Tooltip title="Edit Episode" arrow placement="bottom-start" className="me-1">
                              <IconButton LinkComponent={Link} to={`/admin/episods/edit/${item._id}`} size="small">
                                <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Add Assets/Edit Assets" arrow placement="bottom-start">
                              <IconButton LinkComponent={Link} to={`/admin/seasons/${item.season._id}/add/asset`} size="small">
                                <ControlPointIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Episode" arrow placement="bottom-start">
                              <IconButton size="small" onClick={() => { DeleteEpisode(item._id) }}>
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
            </div> :
              <Alert variant="filled" severity="error">
                Episodes does not exist!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Episods;