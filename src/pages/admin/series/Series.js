import { IconButton, Button, Tooltip, Stack, Pagination, Switch } from '@mui/material';
import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Table, Form } from 'react-bootstrap';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { useEffect, Fragment, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { Avatar, Chip } from '@mui/material';
import { toast } from 'react-toastify';
import { Alert } from '@mui/material';
import swal from 'sweetalert';
import axios from 'axios';

const Series = () => {
  const { page } = useParams()
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [series, setSetSeries] = useState([])
  const [totalPage, setTotalPage] = useState(0)
  const [isLoader, setIsLoader] = useState(true)
  const [pagination, setPagination] = useState([])
  const [currentPage, setCurrentPage] = useState('')

  const resetFun = () => {
    setInput('');
    page ? ListSeries(page) : ListSeries(1);
  }

  const ListSeries = (page) => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/series/list?page=${page}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSetSeries(res.data.data)
        setTotalPage(res.data?.pages)
        setCurrentPage(res.data.current)
        let updatePag = [];
        for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
        setPagination(updatePag);
      }
      setIsLoader(false);
    }).catch((err) => {
      checktoken(err);
      setSetSeries([]);
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const DeleteSeries = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this series!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios.delete(`${BASEURL}/admin/series/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
            page ? ListSeries(page) : ListSeries(1);
          }
        }).catch((err) => {
          checktoken(err);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your Series is safe!") }
    });
  }

  const SearchSeries = (value, npage) => {
    if (value !== "") {
      axios.get(`${BASEURL}/admin/series/search?page=${npage ? npage : 1}&text=${value}`, {
        headers: headers()
      }).then((res) => {
        if (res.data?.success === true) {
          setSetSeries(res.data.data)
          setTotalPage(res.data?.pages)
          setCurrentPage(res.data.current)
          let updatePag = [];
          for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
          setPagination(updatePag);
        }
      }).catch((err) => {
        checktoken(err);
        if (err?.response?.data?.success === false) {
          setTotalPage(0)
          setSetSeries([])
          setPagination([])
          setCurrentPage('')
          toast.error(err.response.data.error);
        }
      })
    } else {
      page ? ListSeries(page) : ListSeries(1)
    }
  }

  const handleChange = (e, id) => {
    setIsLoader(true)
    axios.put(`${BASEURL}/admin/series/recomemded/${id}`, { status: e.target.checked }, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        page ? ListSeries(page) : ListSeries(1);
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

  useEffect(() => {
    page ? ListSeries(page) : ListSeries(1);

    // eslint-disable-next-line
  }, [navigate])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Series List</Card.Title>
          <div className="d-md-flex">
            <Form.Group className="d-flex me-2">
              <Form.Control type="text" value={input} onChange={(e) => { setInput(e.target.value); SearchSeries(e.target.value, null) }} placeholder="Search users" />
              <Button type="button" onClick={() => { resetFun() }} className="ms-2 bg-green1-main hover:bg-green1-dark p-2 text-white">reset</Button>
            </Form.Group>
            <Stack direction="row" spacing={1}>
              <Button LinkComponent={Link} to="/admin/episods/create" startIcon={<AddIcon />} size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white">add episode</Button>
              <Button LinkComponent={Link} to="/admin/seasons/create" startIcon={<AddIcon />} size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white">add season</Button>
              <Button LinkComponent={Link} to="/admin/series/create" startIcon={<AddIcon />} size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white">add series</Button>
            </Stack>
          </div>
        </Card.Header>
        <Card.Body>
          {
            series.length > 0 ?
              <Fragment>
                <div className="d-block table-responsive">
                  <Table striped bordered hover className="m-0 custom-tbl">
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>Thumbnail</th>
                        <th>Name</th>
                        <th>Recomended</th>
                        <th>Category</th>
                        <th>Topics</th>
                        <th>Seasons</th>
                        <th>Episodes</th>
                        <th>Created at</th>
                        <th>Author</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        series.map((item, index) => {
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
                                {item.title?.length > 30 ? item.title?.slice(0, 30) + '...' : item.title}</td>
                              <td>
                                <Switch
                                  checked={item.isFeatured}
                                  onChange={(e) => { handleChange(e, item._id) }}
                                  inputProps={{ 'aria-label': 'controlled' }}
                                />
                              </td>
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
                                <Chip color='primary' label={item.totalSeason} />
                              </td>
                              <td className="fw-bold">
                                <Chip color='primary' label={item.totalEpisodes} />
                              </td>
                              <td>{new Date(item.createdAt).toDateString()}</td>
                              <td>{item?.authorInfo?.name}</td>
                              <td>
                                <Tooltip title="Edit" placement="bottom-start" arrow>
                                  <IconButton LinkComponent={Link} to={`/admin/series/edit/${item._id}`} size="small">
                                    <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="View Seasons" placement="bottom-start" arrow>
                                  <IconButton LinkComponent={Link} to={`/admin/series/${item._id}/seasons`} size="small">
                                    <VisibilityIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete Series" placement="bottom-start" arrow>
                                  <IconButton size="small" onClick={() => { DeleteSeries(item._id) }}>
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
                {(pagination.length > 1 && input === '') &&
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/series/${value}`)} />
                  </div>
                }
                {(pagination.length > 1 && input !== '') &&
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => SearchSeries(input, value)} />
                  </div>
                }
              </Fragment> :
              <Alert variant="filled" severity="error">
                Series does not exist!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container >
  )
}

export default Series;