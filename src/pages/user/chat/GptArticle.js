import { SaveArticleHistory } from '../../../redux/slices/ArticleProjectSlice'
import { SaveArticleReq } from '../../../redux/slices/SaveArticleSlice'
import { WordCountRequest } from '../../../redux/slices/WordCountSlice'
import ButtonSpinner from '../../../components/frontend/ButtonSpinner'
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import Toaster from '../../../components/common/Toaster'
import logo from '../../../assets/images/logo_blue.png'
import { useDispatch, useSelector } from 'react-redux'
import { Stack, Form, Card } from 'react-bootstrap'
import ErrorIcon from '@mui/icons-material/Error'
import ProjectComponent from './ProjectComponent'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Button } from '@mui/material'
import { toast } from "react-toastify"

function GptArticle() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [word, setWord] = useState(50)
  const [topic, setTopic] = useState('')
  const [content, setContent] = useState([])
  const [industry, setIndustry] = useState('')
  const [spinner, setSpinner] = useState(false)
  const user = useSelector(state => state.AuthSlice)
  const [isComplete, setIsComplete] = useState(false)
  const totalwords = useSelector(state => state.WordCountSlice)
  const { data: project } = useSelector(state => state.ArticleProjectSlice)

  const handleCopy = (content) => {
    (content) ? toast.success('Response copied to clipboard!') : toast.error('Response not found !');
  };

  const GenerateArticle = async (e) => {
    e.preventDefault();
    dispatch(WordCountRequest())
    setSpinner(true);
    try {
      if (word === 0 || word === '') {
        toast.error('Please the total word!');
        setSpinner(false)
        return false;
      }
      if (topic === "") {
        toast.error('Please enter the topic to generate article!');
        setSpinner(false)
        return false;
      }
      if (industry === "") {
        toast.error('Please enter the industry to generate article!');
        setSpinner(false)
        return false;
      }
      const formData = {
        word: +word,
        industry: industry,
        topic: topic,
      }
      const message = JSON.stringify(formData);
      setWord("")
      setIndustry("")
      setTopic('')
      const response = await fetch(`${BASEURL}/user/generate/article`, {
        method: 'POST',
        responseType: 'stream',
        headers: headers(),
        body: message,
      });

      //eslint-disable-next-line
      const readData = response.body.pipeThrough(new TextDecoderStream()).getReader();
      setSpinner(false);
      let aiRes = '';
      while (true) {
        const { done, value } = await readData.read();
        if (done) { break; }
        aiRes += value;
        setContent([...content, { airesponse: aiRes }]);
      }
      setIsComplete(true)
      const saveArticle = { topic: topic, airesponse: aiRes, industry: industry }
      const savehistory = { prompt: topic, type: 'article', airesponse: aiRes, project: project._id, };
      dispatch(SaveArticleReq(saveArticle))
      dispatch(SaveArticleHistory(savehistory))
      dispatch(WordCountRequest())
    } catch (err) {
      setSpinner(false);
      checktoken(err);
      if (err?.response?.data?.error) {
        toast.error(err.response.data.error);
      }
    }
  }

  useEffect(() => {
    const userplan = user?.currentplan?.plankey;
    const userstatus = user?.currentplan?.status;
    if (!user?.currentplan) {
      navigate('/user/chat/outside')
    } else if (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual') {
      navigate('/user/chat/outside')
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
      navigate('/user/chat/outside')
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
      navigate('/user/chat/outside')
    } else {
      dispatch(WordCountRequest())
    }
  }, [])

  return (
    <div className="h-100">
      <ProjectComponent />
      <Toaster />
      <Stack className="h-100">
        <div className="text-center col">
          <div className="h-100 d-grid py-3" style={{ placeItems: "center" }}>
            <div>
              <img src={logo} alt="logo" style={{ maxWidth: "100px" }}
                className="object-fit-contain" />
              <h2 className="mt-3">Wisdomchat Article Writer</h2>
            </div>
          </div>
        </div>

        <div className={`mx-auto p-4 rounded border mb-5 ${content.length === 0 ? 'col-md-6 col-11' : 'col-sm-11'}`}>
          {content.length === 0 &&
            <Form onSubmit={GenerateArticle}>
              <Form.Group className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <Form.Label>Words <ErrorIcon className="text-body-tertiary fs-6" /></Form.Label>
                  {/* <span>0/200</span> */}
                </div>
                <Form.Control type="number" placeholder="Enter total number of words" value={word} onChange={(e) => { setWord(e.target.value) }} />
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <Form.Label>Topic <ErrorIcon className="text-body-tertiary fs-6" /></Form.Label>
                  {/* <span>0/200</span> */}
                </div>
                <Form.Control type="text" placeholder="Artificial Intelligence in Copywriting" value={topic} onChange={(e) => { setTopic(e.target.value) }} />
              </Form.Group>
              <Form.Group className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <Form.Label>Be more specific <ErrorIcon className="text-body-tertiary fs-6" /></Form.Label>
                  {/* <span>0/200</span> */}
                </div>
                <Form.Control type="text" placeholder="Be more specific" onChange={(e) => { setIndustry(e.target.value) }} />
              </Form.Group>
              <Button type="submit" className="bg-primary-light hover:bg-primary-main text-white" >Generate Article {spinner === true && <ButtonSpinner />}</Button>
            </Form>
          }
          {content.length > 0 &&
            <Card className="border-0">
              <Card.Title> {topic}</Card.Title>
              <Card.Body className="p-0">
                {content.map((item, index) => (
                  <div key={index} style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word' }}>{item.airesponse}</div>
                ))}
                {isComplete === true &&
                  <div className='mt-3 d-flex align-items-center justify-content-between'>
                    <Button type="button" onClick={() => { setContent([]); setIsComplete(false) }}>Reset</Button>
                    <CopyToClipboard text={content[0].airesponse}>
                      <button className="btn p-0 d-flex align-items-center like-btns me-2" onClick={() => handleCopy(content[0].airesponse)}>
                        <ContentCopyIcon className="me-1" /> Copy
                      </button>
                    </CopyToClipboard>
                  </div>
                }
              </Card.Body>
            </Card>
          }
        </div>
      </Stack>
    </div>
  )
}

export default GptArticle
