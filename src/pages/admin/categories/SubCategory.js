import { IconButton, Button, Tooltip, Pagination } from '@mui/material';
import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { Link, useParams, useNavigate } from 'react-router-dom';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { useEffect, useState, useId, Fragment } from 'react';
import Toaster from '../../../components/common/Toaster';
import { Container, Card, Table, Form } from 'react-bootstrap';
import Loader from '../../../components/common/Loader';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { Avatar } from '@mui/material';
import { toast } from 'react-toastify';
import { Alert } from '@mui/material';
import swal from 'sweetalert';
import axios from 'axios';

const SubCategory = ()=>{
    const listId = useId();
    const { catid, page } = useParams()
    const navigate = useNavigate()
    const [isLoader, setIsLoader] = useState(true)
    const [totalPage, setTotalPage] = useState(0)
    const [categories, setCategories] = useState([])
    const [pagination, setPagination] = useState([])
    const [currentPage, setCurrentPage] = useState('')

    const ListCategory = (page) => {
        setIsLoader(true)
        axios.get(`${BASEURL}/admin/subcategories/${catid}?page=${page}`, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                setTotalPage(res.data?.pages)
                setCategories(res.data.data)
                setCurrentPage(res.data.current)
                let updatePag = [];
                for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
                setPagination(updatePag);
            }
            setIsLoader(false)
        }).catch((err) => {
            checktoken(err);
            setIsLoader(false);
            if (err?.response?.data?.success === false) {
                toast.error(err.response.data.error);
            }
        })
    }

    const DeleteCategory = (id) => {
        swal({
          title: "Are you sure?",
          text: "Once deleted, you will not be able to recover this category!",
          icon: "warning",
          buttons: true,
          dangerMode: true,
        }).then((willDelete) => {
          if (willDelete) {
            axios.delete(`${BASEURL}/admin/category/delete/${id}`, {
              headers: headers()
            }).then((res) => {
              if (res?.data?.success === true) {
                swal(res.data.msg, { icon: "success" });
              }
              ListCategory(page);
            }).catch((err) => {
              checktoken(err);
              if (err?.response?.data?.success === false) {
                toast.error(err.response.data.error);
              }
            })
          } else { swal("Your category is safe!") }
        });
    }

    const SearchCategory = (value)=>{
        if(value === ''){
            ListCategory(page ? page : 1)
        }else{
            axios.get(`${BASEURL}/admin/search/category?text=${value}`, {
                headers: headers()
            }).then((res) => {
                if (res?.data?.success === true) {
                    setTotalPage(res.data?.pages)
                    setCategories(res.data.data)
                    setCurrentPage(res.data.current)
                    let updatePag = [];
                    for (let i = 1; i <= res.data.pages; i++) { updatePag.push(i) }
                    setPagination(updatePag);
                }
            }).catch((err) => {
                checktoken(err);
                setTotalPage(0)
                setCategories([])
                setCurrentPage('')
                setPagination([])
                if (err?.response?.data?.success === false) {
                    toast.error(err.response.data.error);
                }
            })
        }
    }

    useEffect(() => {
        page ? ListCategory(page) : ListCategory(1);
    
        // eslint-disable-next-line
      }, [navigate])

    return (
        <Container>
            {isLoader === true && <Loader />}
            <Toaster />
            <Card className='shadow-sm border-0'>
                <Card.Header className="d-flex align-items-center justify-content-between">
                    <Card.Title className="my-2">Child Categories List</Card.Title>
                    <div className="d-flex">
                        <Form.Control type="text" className="me-2" placeholder='Search Category' style={{width:'300px'}} onChange={(e)=>SearchCategory(e.target.value)}/>
                        <Button
                        size="small"
                        LinkComponent={Link}
                        startIcon={<AddIcon />}
                        to="/admin/category/create"
                        className="bg-green1-main hover:bg-green1-dark p-2 text-white"
                        >add category</Button>
                    </div>
                </Card.Header>
                <Card.Body>
                    { categories.length > 0 ?
                    <Fragment>
                        <div className="d-block table-responsive">
                        <Table striped bordered hover className="m-0 custom-tbl">
                            <thead>
                            <tr>
                                <th>No.</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Parent Category</th>
                                <th>Type</th>
                                <th>Created at</th>
                                <th>Actions</th>
                            </tr>
                            </thead>
                            <tbody>
                            { categories.map((item, index) => {
                                return (
                                    <tr key={`${listId}_${index}`}>
                                        <td> {page > 1 ? (10 * page) + (index - 9) : index + 1 } </td>
                                        <td> <Avatar alt="img" src={item.image} /> </td>
                                        <td>{item.name}</td>
                                        <td className="fw-bold"> {item?.category?.name ? item?.category?.name : '--'} </td>
                                        <td>{item.type === 'videos' ? 'Video/Audio/Documents' : item.type}</td>
                                        <td>{new Date(item.createdAt).toDateString()}</td>
                                        <td>
                                            <Tooltip title="Edit" arrow placement="bottom-start">
                                                <IconButton LinkComponent={Link} to={`/admin/category/edit/${item._id}`} size="small" className="text-primary">
                                                    <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                                </IconButton>
                                            </Tooltip>
                                            {/* <Tooltip title="View Categories" arrow placement="bottom-start">
                                                <IconButton LinkComponent={Link} to={`/admin/category/edit/${item._id}`} size="small" className="text-primary">
                                                    <RemoveRedEyeIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                                                </IconButton>
                                            </Tooltip> */}
                                            <Tooltip title="Delete" arrow placement="bottom-start">
                                                <IconButton size="small" className="text-danger" onClick={() => { DeleteCategory(item._id) }}>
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
                            <Pagination count={totalPage} page={+currentPage} defaultPage={1} onChange={(e, value) => navigate(`/admin/categories/${value}`)} />
                        </div>
                        }
                    </Fragment>
                    :
                    <Alert variant="filled" severity="error">
                        Categories does not exist!
                    </Alert>
                }
                </Card.Body>
            </Card>
        </Container>
    )
}

export default SubCategory;