import { checktoken, BASEURL, headers, UPLOAD_CKEDITOR_URL } from '../../../utils/helper';
import ButtonSpinner from '../../../components/frontend/ButtonSpinner';
import ArabicTagInput from '../../../components/admin/ArabicTagInput';
import { Card, Col, Container, Form, Row } from 'react-bootstrap';
import { Button, Autocomplete, TextField } from '@mui/material';
import EngTagInput from '../../../components/admin/EngTagInput';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useNavigate, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Toaster from '../../../components/common/Toaster';
import Loader from '../../../components/common/Loader';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import { useEffect, useState } from 'react';
import Select from "react-dropdown-select";
import { toast } from 'react-toastify';
import axios from 'axios'

const EditEpisode = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [series, setSeries] = useState()
  const [title, setTitle] = useState('')
  const [season, setSeason] = useState('')
  const [seasons, setSeasons] = useState([])
  const [subtitle, setSubtitle] = useState('')
  const [episodes, setEpisodes] = useState([])
  const [spinner, setSpinner] = useState(false)
  const [isLoader, setIsLoader] = useState(true)
  const [episodeVal, setEpisodeVal] = useState([])
  const [serieslist, setSeriesList] = useState([])
  const [arabictags, setArabicTags] = useState([])
  const [description, setDescription] = useState('')
  const [englishtags, setEnglishTags] = useState([])
  const [critiques, setWatchCritiques] = useState([])
  const [arabictagsVal, setArabicTagsVal] = useState([])
  const [englishtagsVal, setEnglishTagsVal] = useState([])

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
      watchcritiques:critiques,
      description: description,
    };
    axios.put(`${BASEURL}/admin/episode/update/${id}`, formData, {
      headers: headers(),
    }).then((res) => {
      if (res?.data?.success === true) {
        toast.success(res.data.msg);
        navigate(`/admin/seasons/${season}/episods`)
      }
    }).catch((err) => {
      checktoken(err);
      setSpinner(false);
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
      EditEpisode(id)
    }).catch((err) => {
      checktoken(err);
      setIsLoader(false);
      if (err?.response?.data?.success === false) {
        toast.error(err.response.data.error);
      }
    })
  }

  const EditEpisode = () => {
    setIsLoader(true);
    axios.get(`${BASEURL}/admin/episode/edit/${id}`, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        const arbictags = res?.data?.tags.filter((item)=>item.type==='arabic');
        const engtags = res?.data?.tags.filter((item)=>item.type==='english');
        setArabicTags(arbictags?.length ? arbictags.map(({keyword})=>keyword):[])
        setArabicTagsVal(arbictags?.length ? arbictags.map(({keyword})=>keyword):[])

        setEnglishTagsVal(engtags?.length ? engtags.map(({keyword})=>keyword):[])
        setEnglishTags(engtags?.length ? engtags.map(({keyword})=>keyword):[])

        setEpisodeVal(res?.data?.watchcritique ? res?.data?.watchcritique : [])
        setTitle(res.data?.data?.title ? res.data?.data?.title : '')
        setSeries(res.data?.data?.series ? res.data?.data?.series : '')
        SeriesSeasonList(res.data?.data?.series);
        setSeason(res.data?.data?.season ? res.data?.data?.season : '')
        setSubtitle(res.data?.data?.subtitle ? res.data?.data?.subtitle : '')
        setDescription(res.data?.data?.description ? res.data?.data?.description : '')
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

  const SearchEpisode = (value)=>{
    if(value !== ""){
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
  }

  const selectedTags = (tags) => {
    setEnglishTags(tags)
  };
  
  const selectedArTags = (tags) => {
    setArabicTags(tags)
  };


  useEffect(() => {
    ListSeries();

    // eslint-disable-next-line
  }, [])

  return (
    <Container>
      {isLoader === true && <Loader />}
      <Toaster />
      <Card className='shadow-sm border-0'>
        <Card.Header className="d-flex align-items-center justify-content-between">
          <Card.Title className="my-2">edit Episode information</Card.Title>
          <Button size="small" className="bg-green1-main hover:bg-green1-dark p-2 text-white" onClick={() => { window.history.back() }}><ArrowBackIcon className="me-1" />back</Button>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleEpisode}>
            <Row>
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" placeholder="Enter Episode Title" name="title" className='custom-field' value={title} onChange={(e) => { setTitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Form.Select className="form-select custom-field" name="series" value={series} onChange={(e) => { setSeries(e.target.value); setSeason(''); SeriesSeasonList(e.target.value); }}>
                    <option value="">Select series</option>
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
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Form.Select className="form-select custom-field" name="series" value={season} onChange={(e) => { setSeason(e.target.value); }}>
                    <option value="">Select season</option>
                    {
                      seasons.length > 0 && seasons.map((item, index) => {
                        return (
                          <option key={index} value={item._id}>Season {item.title}</option>
                        )
                      })
                    }
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Form.Control type="text" name="subtitle" className="custom-field" placeholder="Enter Episode Subtitle" value={subtitle} onChange={(e) => { setSubtitle(e.target.value) }} />
                </Form.Group>
              </Col>
              <Col md={12}>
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
              <Col md={6} >
                <Form.Group className="input-field mb-3">
                  <Autocomplete
                      multiple
                      id="multiple-limit-tags"
                      options={episodes}
                      getOptionLabel={(option) => option?.title ?? ""}
                      value={episodeVal||[]}
                      getOptionKey={(option) => option?._id}
                      sx={{ width: '500px' }}
                      onInputChange={(e) => { SearchEpisode(e?.target?.value) }}
                      renderInput={(params) => (
                        <TextField {...params} placeholder="Select Watch Critiques Episode" />
                      )}
                      onChange={(_, val) => {
                        setEpisodeVal(val)
                        setWatchCritiques(val?.map((item, i) => item?._id))
                      }}
                    />
                </Form.Group>
              </Col>
              <Col md={6} className="mb-3">
                <EngTagInput selectedTags={selectedTags} data={englishtagsVal}/>
              </Col>
              <Col md={6} className="mb-3">
                <ArabicTagInput selectedArTags={selectedArTags} data={arabictagsVal}/>
              </Col>
              <Form.Group className="input-field">
                <Button type="submit" className="bg-green1-main hover:bg-green1-dark p-2 text-white">Submit {spinner === true && <ButtonSpinner />}</Button>
              </Form.Group>
            </Row>
          </Form>

        </Card.Body>
      </Card>
    </Container>
  )
}

export default EditEpisode;