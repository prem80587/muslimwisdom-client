import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import ArabicTagInput from '../../../components/admin/ArabicTagInput';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Autocomplete, Button, TextField } from '@mui/material';
import EngTagInput from '../../../components/admin/EngTagInput';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios'

const AddEpisod = () => {
  const navigate = useNavigate()
  const [series, setSeries] = useState()
  const [title, setTitle] = useState('')
  const [season, setSeason] = useState('')
  const [seasons, setSeasons] = useState([])
  const [subtitle, setSubtitle] = useState('')
  const [episodes, setEpisodes] = useState([])
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [serieslist, setSeriesList] = useState([])
  const [arabictags, setArabicTags] = useState([])
  const [englishtags, setEnglishTags] = useState([])
  const [description, setDescription] = useState('')
  const [critiques, setWatchCritiques] = useState([])

  const handleEpisode = (e) => {
    setSpinner(true);
    e.preventDefault();
    const formData = {
      title: title,
      series: series,
      season: season,
      subtitle: subtitle,
      arabictags:arabictags,
      englishtags:englishtags,
      description: description,
      watchcritiques: critiques,
    };
    axios.post(`${BASEURL}/admin/episode/create`, formData, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        toast.success(res.data.msg);
        navigate(`/admin/seasons/${season}/episods`)
      }
    }).catch((err) => {
      checktoken(err);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const SeriesSeasonList = (id) => {
    axios.get(`${BASEURL}/admin/series/${id}/seasons`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSeasons(res.data.data)
      }
    }).catch((err) => {
      checktoken(err);
      setSeasons([]);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const ListSeries = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/dropdown/series`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setSeriesList(res.data.data)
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

  const SearchEpisode = (value) => {
    if (value !== "") {
      axios.get(`${BASEURL}/admin/search/episode?text=${value}`, {
        headers: headers()
      }).then((res) => {
        if (res?.data?.success === true) {
          setEpisodes(res.data.data)
        }
      }).catch((err) => {
        checktoken(err);
        if (err?.response?.data?.success === false) {
          toast.error(err.response.data.error);
        }
      })
    }
    return episodes
  }

  const selectedTags = (tags) => {
    setEnglishTags(tags)
  };
  
  const selectedArTags = (tags) => {
    setArabicTags(tags)
  };

  useEffect(() => {
    ListSeries();
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">Add Episode</Card.Title>
          <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleEpisode}>
            <Row>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" placeholder="Enter Episode Title" name="title" className='custom-field' value={title} onChange={(e) => { setTitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Select className="form-select custom-field" name="series" value={series} onChange={(e) => { setSeries(e.target.value); setSeason(''); SeriesSeasonList(e.target.value); }}>
                    <option>Select series</option>
                    {
                      serieslist.length > 0 && serieslist.map((item, index) => {
                        return (
                          <option key={index} value={item._id}>{item.title}</option>
                        )
                      })
                    }
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Select className="form-select custom-field" name="series" value={season} onChange={(e) => { setSeason(e.target.value); }}>
                    <option>Select season</option>
                    {
                      seasons.length > 0 && seasons.map((item, index) => {
                        return (
                          <option key={index} value={item._id}>{item.name ? item.name : 'Season ' + item.title}</option>
                        )
                      })
                    }
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="subtitle" className="custom-field" placeholder="Enter Episode Subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col sm={12}>
                <Form.Group className="input-field mb-3">
                  <CKEditor
                    editor={ClassicEditor}
                    data={description}
                    config={{
                      ckfinder: {
                        uploadUrl: UPLOAD_CKEDITOR_URL
                      },
                      mediaEmbed: {
                        previewsInData: true,
                        elementName: 'iframe',
                      },
                      link: {
                        addTargetToExternalLinks: true,
                      },
                      image: {
                        resizeUnit: 'px',
                        resizeOptions: [{
                          name: 'resizeImage:original',
                          value: null,
                          label: 'Original size'
                        },
                        {
                          name: 'resizeImage:50',
                          value: '50',
                          label: 'Medium size'
                        },
                        {
                          name: 'resizeImage:75',
                          value: '75',
                          label: 'Large size'
                        }]
                      },
                    }}
                    onChange={(event, editor) => {
                      setDescription(editor?.getData())
                    }}
                  />
                </Form.Group>
              </Col>
              <Col md={6} className="mb-3">
                <Autocomplete
                  multiple
                  id="multiple-limit-tags"
                  options={episodes}
                  getOptionLabel={(option) => option?.title ?? ""}
                  getOptionKey={(option) => option?._id}
                  sx={{ width: '500px' }}
                  onInputChange={(e) => { SearchEpisode(e?.target?.value) }}
                  renderInput={(params) => (
                    <TextField {...params} placeholder="Select Watch Critiques Episode" />
                  )}
                  onChange={(_, val) => {
                    setWatchCritiques(val?.map((item, i) => item?._id))
                  }}
                />
              </Col>
              <Col md={6} className="mb-3">
                <EngTagInput selectedTags={selectedTags}/>
              </Col>
              <Col md={6} className="mb-3">
                <ArabicTagInput selectedArTags={selectedArTags}/>
              </Col>
              <Col md={12}>
                <Form.Group className="input-field">
                  <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Submit {spinner === true && <ButtonSpinner />}</Button>
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  )
}
export default AddEpisod;