import { BASEURL, headers, checktoken } from '../../../utils/helper';
import { Alert, IconButton, Button, Tooltip, Stack } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import { Container, Card, Table } from 'react-bootstrap';
import Loader from '../../../components/common/Loader';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, useParams } from 'react-router-dom';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import swal from 'sweetalert';
import axios from 'axios';

const Season = () => {
  const { id } = useParams()
  const [seasons, setSetSeasons] = useState([])
  const [isLoader, setIsLoader] = useState(true)

  const SeriesSeasonList = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/series/${id}/seasons`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSetSeasons(res.data.data)
      }
      setIsLoader(false);
    }).catch((err) => {
      checktoken(err);
      setSetSeasons([])
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const DeleteSeason = (id) => {
    swal({
      title: "Are you sure?",
      text: "Once deleted, you will not be able to recover this season!",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        axios.delete(`${BASEURL}/admin/season/delete/${id}`, {
          headers: headers()
        }).then((res) => {
          if (res?.data?.success === true) {
            swal(res.data.msg, { icon: "success" });
            SeriesSeasonList();
          }
        }).catch((err) => {
          checktoken(err);
          if (err?.response?.data?.success === false) {
            toast.error(err.response.data.error);
          }
        })
      } else { swal("Your season is safe!") }
    });
  }

  useEffect(() => {
    SeriesSeasonList();

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Season List</Card.Title>
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              LinkComponent={Link}
              startIcon={<AddIcon />}
              to="/admin/seasons/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >add season</Button>
            <Button
              size="small"
              startIcon={<AddIcon />}
              LinkComponent={Link}
              to="/admin/episods/create"
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
            >add episode</Button>
            <Button
              size="small"
              startIcon={<ArrowBackIcon />}
              className="bg-green1-main hover:bg-green1-dark p-2 text-white"
              onClick={() => { window.history.back() }}
            >back</Button>
          </Stack>
        </Card.Header>
        <Card.Body>
          {
            seasons.length > 0 ? <div className="d-block table-responsive">
              <Table striped bordered hover className="m-0 custom-tbl">
                <thead>
                  <tr>
                    <th>No.</th>
                    <th>Title</th>
                    <th>Episods</th>
                    <th>Series</th>
                    <th>Created at</th>
                    <th>Author</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    seasons.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td> {item?.name ? item?.name : 'Season ' + item.title}</td>
                          <td className="fw-bold">
                            {item.totalEpisodes}
                          </td>
                          <td className="fw-bold">
                            {item?.seriesinfo?.name}
                          </td>
                          <td>{new Date(item.createdAt).toDateString()}</td>
                          <td>{item?.authorinfo?.name}</td>
                          <td>
                            <Tooltip title="Edit" placement="bottom-start" arrow>
                              <IconButton LinkComponent={Link} to={`/admin/seasons/edit/${item._id}`} size="small">
                                <EditIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="View Episodes" arrow placement="bottom-start" className="me-1">
                              <IconButton LinkComponent={Link} to={`/admin/seasons/${item._id}/episods`} size="small">
                                <VisibilityIcon className="text-green1-main hover:text-green1-dark" fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete Season" arrow placement="bottom-start">
                              <IconButton size="small" onClick={() => { DeleteSeason(item._id) }}>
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
                Seasons does not exist!
              </Alert>
          }
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Season;