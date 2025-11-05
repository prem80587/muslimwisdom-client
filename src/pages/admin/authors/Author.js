import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { Container, Card, Table } from 'react-bootstrap';
import { Avatar, IconButton, Button, Tooltip, Pagination } from '@mui/material';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { Fragment, useEffect, useState } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { Alert, Switch } from '@mui/material';
import { toast } from 'react-toastify';
import swal from 'sweetalert';
import axios from 'axios';

const Author = () => {
  const { page } = useParams()
  const navigate = useNavigate()
  const [authors, setAuthors] = useState([])
  const [totalPage, setTotalPage] = useState(0)
  const [isLoader, setIsLoader] = useState(true)
  const [pagination, setPagination] = useState([])
  const [currentPage, setCurrentPage] = useState('')

  const handleChange = (e, id) => {
    setIsLoader(true)
    axios.put(`${BASEURL}/admin/authors/featured/update/${id}`, { isFeatured: e.target.checked }, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        page ? AdminAuthorList(page) : AdminAuthorList(1);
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

  const AdminAuthorList = (page) => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/authors/list?page=${page}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setAuthors(res?.data?.data)
        setTotalPage(res.data?.pages)
        setCurrentPage(res.data.current)
        let updatePag = [];
        for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
        setPagination(updatePag);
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

  const DeleteAuthor = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this author!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios.delete(`${BASEURL}/admin/authors/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
            page ? AdminAuthorList(page) : AdminAuthorList(1);
          }
        }).catch((err) => {
          checktoken(err);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your Author is safe!") }
    });
  }

  useEffect(() => {
    page ? AdminAuthorList(page) : AdminAuthorList(1);

    // eslint-disable-next-line
  }, [navigate])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Author List</Card.Title>
          <div>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<AddIcon />}
              to="/admin/authors/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white">
              add author</Button>
          </div>
        </Card.Header>
        <Card.Body>
          {
            authors.length > 0 ?
              <Fragment>
                <div className="d-block table-responsive">
                  <Table striped bordered hover className="m-0 custom-tbl">
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>Thumbnail</th>
                        <th>Name</th>
                        <th>Featured Scholars</th>
                        <th>Created at</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        authors.map((item, index) => {
                          return (
                            <tr key={index}>
                              <td>
                                {page > 1 ?
                                  (10 * page) + (index - 9) : index + 1
                                }
                              </td>
                              <td>
                                <Avatar alt="img" src={item.image} />
                              </td>
                              <td>{item?.name}</td>
                              <td>
                                <Switch
                                  checked={item.isFeatured}
                                  onChange={(e) => { handleChange(e, item._id) }}
                                  inputProps={{ 'aria-label': 'controlled' }}
                                />
                              </td>
                              <td>{new Date(item.createdAt).toDateString()}</td>
                              <td>
                                <Tooltip title="Edit Admin" placement="bottom-start" arrow>
                                  <IconButton LinkComponent={Link} to={`/admin/authors/edit/${item._id}`} size="small">
                                    <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete Author" placement="bottom-start" arrow>
                                  <IconButton size="small" onClick={() => { DeleteAuthor(item._id) }}>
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
                {pagination.length > 1 &&
                  <div className="d-flex align-items-center justify-content-center mt-3">
                    <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/authors/${value}`)} />
                  </div>
                }
              </Fragment>
              :
              <Alert variant="filled" severity="error">
                Authors does not exist!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container>
  )

}

export default Author;