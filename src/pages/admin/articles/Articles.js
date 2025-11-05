import { Alert, IconButton, Button, Tooltip, Avatar, Pagination } from '@mui/material';
import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Table } from 'react-bootstrap';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { useEffect, useState, Fragment } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import swal from 'sweetalert';
import axios from 'axios';

const Articles = () => {
  const { page } = useParams()
  const navigate = useNavigate()
  const [articles, setArticles] = useState([])
  const [totalPage, setTotalPage] = useState(0)
  const [isLoader, setIsLoader] = useState(true)
  const [pagination, setPagination] = useState([])
  const [currentPage, setCurrentPage] = useState('')

  const ArticleList = (page) => {
    setIsLoader(true)
    axios.get(`${BASEURL}/admin/article/list?page=${page}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setTotalPage(res.data?.pages)
        setArticles(res.data.data)
        setCurrentPage(res.data.current)
        let updatePag = [];
        for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
        setPagination(updatePag);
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

  const DeleteArticle = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this blog!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios.delete(`${BASEURL}/admin/article/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
            ArticleList();
          }
        }).catch((err) => {
          checktoken(err);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your Blog is safe!") }
    });
  }

  useEffect(() => {
    page ? ArticleList(page) : ArticleList(1);

    // eslint-disable-next-line
  }, [navigate])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Blogs</Card.Title>
          <div>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<AddIcon />}
              to="/admin/articles/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >add blog</Button>
          </div>
        </Card.Header>
        <Card.Body>
          {
            articles.length > 0 ?
              <Fragment>
                <div className="d-block table-responsive">
                  <Table striped bordered hover className="m-0 custom-tbl">
                    <thead>
                      <tr>
                        <th>No.</th>
                        <th>Thumbnail</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Created at</th>
                        <th>Author</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {
                        articles.map((item, index) => {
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
                              <td> {item.title?.length > 30 ? item.title?.slice(0, 30) + '...' : item.title}</td>
                              <td>{item?.category?.name}</td>
                              <td>{new Date(item.createdAt).toDateString()}</td>
                              <td>{item?.author?.name}</td>
                              <td>
                                <Tooltip title="Edit" arrow placement="bottom-start">
                                  <IconButton LinkComponent={Link} to={`/admin/articles/edit/${item._id}`} size="small">
                                    <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Edit" arrow placement="bottom-start">
                                  <IconButton onClick={() => { DeleteArticle(item._id) }} size="small">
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
                    <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/articles/${value}`)} />
                  </div>
                }
              </Fragment>

              :
              <Alert variant="filled" severity="error">
                Articles does not exist!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Articles;