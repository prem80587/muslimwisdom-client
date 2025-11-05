import { ChatPromptRequest } from '../../../redux/slices/OutsideProjectSlice'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import { WordCountRequest } from '../../../redux/slices/WordCountSlice'
import { Fragment, useRef, useState, useEffect, useMemo } from "react"
import ButtonSpinner from '../../../components/frontend/ButtonSpinner'
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import { Stack, Button, Form, Row, Col } from "react-bootstrap"
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { openModal } from '../../../redux/slices/ModalSlice'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import Toaster from '../../../components/common/Toaster'
import logo from '../../../assets/images/logo_blue.png'
import { useDispatch, useSelector } from "react-redux"
import ico from '../../../assets/images/Logo-ico.png'
import ProjectComponent from './ProjectComponent'
import { toast } from "react-toastify"
import { Grid } from '@mui/material'
import DOMPurify from 'dompurify'
import axios from 'axios'

function OutsideChat() {
  const chatBlock = useRef();
  const dispatch = useDispatch();
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState('');
  const [height, setHeight] = useState('');
  const [spinner, setSpinner] = useState(false)
  const user = useSelector(state => state.AuthSlice)
  const [rememberChat, setRememberChat] = useState([])
  const totalwords = useSelector(state => state.WordCountSlice)
  const { data: project, chats } = useSelector(state => state.OutsideProjectSlice)
  const userplan = user?.currentplan?.plankey;
  const userstatus = user?.currentplan?.status;

  const handleCopy = (content) => {
    (content) ? toast.success('Content copied to clipboard!') : toast.error('Content not found !');
  };

  const scrollChat = () => {
    setTimeout(function () {
      const objDiv = chatBlock.current;
      if (objDiv !== null && objDiv !== undefined) {
        objDiv.scrollTo({ top: objDiv.scrollHeight, left: 0, behavior: "smooth" });
      }
    })
  }

  const handleSend = async (e) => {
    e.preventDefault();
    const userplan = user?.currentplan?.plankey;
    if (!user?.currentplan) {
      dispatch(openModal(true));
      return false;
    } else if (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual') {
      dispatch(openModal(true));
      return false;
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
      dispatch(openModal(true));
      return false;
    } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
      dispatch(openModal(true));
      return false;
    }

    setInput('');
    setSpinner(true);
    setChat([...chat, { role: 'user', prompt: input }]);
    try {
      scrollChat();
      const message = JSON.stringify({ messages: [...rememberChat, { role: 'user', content: input }] });
      const response = await fetch(`${BASEURL}/user/chats`, {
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
        scrollChat();
        const { done, value } = await readData.read();
        if (done) { break; }
        aiRes += value;
        setChat([...chat, { role: 'user', prompt: input }, { airole: 'assistant', airesponse: aiRes }]);
        scrollChat();
      }

      if (aiRes.length > 10) {
        setTimeout(function () {
          const saveprompt = {
            prompt: input,
            type: 'outside',
            airesponse: aiRes,
            project: project._id,
          };
          if (aiRes.indexOf('{') === -1) {
            setSpinner(false)
            SaveChatHistory(saveprompt);
          }
        }, 200);
      }
    } catch (err) {
      setSpinner(false);
      checktoken(err);
      if (err?.response?.data?.error) {
        toast.error(err.response.data.error);
      }
    }
  }

  const SaveChatHistory = (data) => {
    axios.post(`${BASEURL}/user/create/chat/history`, data, {
      headers: headers()
    }).then((res) => {
      if (res?.data?.success === true) {
        setChat(res.data.data)
      }
      dispatch(WordCountRequest())
    }).catch((err) => {
      checktoken(err)
    })
  }

  useMemo(() => {
    if (chats?.length > 0) {
      const arr = [];
      chats.filter((x, _) => {
        if (x.type === 'outside' && x.prompt !== '') {
          arr.push({ role: x.role, content: x.prompt }, { role: x.airole, content: x.airesponse });
        }
      })
      setRememberChat([...arr.slice(Math.max(arr.length - 5, 1))]);
      setChat(chats)
      scrollChat();
    } else {
      setChat([])
    }
    return chat;
  }, [chats])

  useEffect(() => {
    dispatch(WordCountRequest())
    setHeight(document.getElementById("chat-layout").offsetHeight)
    if (Object.keys(project).length > 0) {
      if (totalwords < 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
        dispatch(ChatPromptRequest({ id: project._id, type: 'outside' }))
      } else if (userstatus !== 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
        dispatch(ChatPromptRequest({ id: project._id, type: 'outside' }))
      } else if (totalwords < 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
        dispatch(ChatPromptRequest({ id: project._id, type: 'outside' }))
      } else if (userstatus !== 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
        dispatch(ChatPromptRequest({ id: project._id, type: 'outside' }))
      }
    }
    //eslint-disable-next-line
  }, [project])

  return (
    <div className="flex flex-col" style={{ height: `calc(100vh - ${height}px)` }}>
      {(totalwords < 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) &&
        <ProjectComponent />
      }
      {(userstatus !== 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) &&
        <ProjectComponent />
      }

      {(totalwords < 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) &&
        <ProjectComponent />}
      {(userstatus !== 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) &&
        <ProjectComponent />}
      <Toaster />
      {/* ref={chatBlock} */}
      {/* ScrollToBottom */}
      <div id="chat-body" className="grow chat-block overflow-y-auto h-full p-[20px]" ref={chatBlock} >
        {chat.length > 0 ?
          <Grid container className={`hide-scroll-bar chat-section ${chat.length > 0 ? "flex justify-end flex-col" : ""}`} >
            {chat.map((item, index) => (
              <Fragment key={index}>
                {(item.role === 'user' && item.prompt !== "") &&
                  <Grid item xs={12} md={10} className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start ${item.promptrole} w-100`}>
                    <div className="d-flex ms-auto flex-grow-1 align-items-start">
                      <div className='d-block'>
                        <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2">
                          {user?.firstname?.split('')[0]}
                          {user?.lastname?.split('')[0]}
                        </span>
                      </div>
                      <div className='leading-loose w-100' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word' }}>
                        <div className="question" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.prompt.replaceAll('\\n', '').replaceAll('<br>', '')) }} /></div>
                    </div>
                  </Grid>
                }

                {item.airole === 'assistant' &&
                  <Grid item xs={12} md={10} className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start w-100 answer`}>
                    <div className='d-block'>
                      <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2 p-1">
                        <img className="w-100 h-100" src={ico} alt="ico" />
                      </span>
                    </div>
                    <div className='d-block flex-grow-1 answer-div'>
                      <div className='leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>

                        <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.airesponse).replaceAll("GPT-3", "GPT-4").replaceAll("gpt-3", "GPT-4") }} />
                      </div>
                      {item?._id &&
                        <div className="d-flex align-items-center justify-content-end mt-1">
                          <CopyToClipboard text={item.airesponse}>
                            <button className="btn p-0 d-flex align-items-center like-btns me-2" onClick={() => handleCopy(item.airesponse)}>
                              <ContentCopyIcon className="me-1" /> Copy
                            </button>
                          </CopyToClipboard>
                        </div>
                      }

                    </div>
                  </Grid>
                }
              </Fragment>
            )
            )}
          </Grid> :
          <div className="h-100">
            <Stack className="h-100">
              <div className="text-center col">
                <div className="h-100 d-grid" style={{ placeItems: "center" }}>
                  <div>
                    <img src={logo} alt="logo" style={{ maxWidth: "100px" }}
                      className="object-fit-contain" />
                    <h2 className="mt-3">How can I help you today?</h2>
                  </div>
                </div>
              </div>
              <Row className="m-0">
                <Col md={6} className="mb-2">
                  <div className="prompt border p-2 rounded-1 position-relative">
                    {/* <h6>Title 1</h6> */}
                    <p className="system-prompt">In Islamic mysticism, how does the concept of 'Taqwa' (God-consciousness) influence the pursuit of spiritual enlightenment and daily conduct?</p>
                    <Button type="button" onClick={() => { setInput(`In Islamic mysticism, how does the concept of 'Taqwa' (God-consciousness) influence the pursuit of spiritual enlightenment and daily conduct?`) }} className="up-arrow-btn chat-btn" ><ArrowUpwardRoundedIcon /></Button>
                  </div>
                </Col>
                <Col md={6} className="mb-2">
                  <div className="prompt border p-2 rounded-1 position-relative">
                    <p className="system-prompt">How does Islamic tradition reconcile the historical accounts of ethical dilemmas faced by prophets with modern ethical standards</p>
                    <Button type="button" onClick={() => { setInput(`How does Islamic tradition reconcile the historical accounts of ethical dilemmas faced by prophets with modern ethical standards`) }} className="up-arrow-btn chat-btn" ><ArrowUpwardRoundedIcon /></Button>
                  </div>
                </Col>
                <Col md={6} className="mb-2">
                  <div className="prompt border p-2 rounded-1 position-relative">
                    <p className="system-prompt">What are the spiritual and communal benefits of Ramadan that extend beyond fasting, and how do they resonate with the core values of Islam?</p>
                    <Button type="button" onClick={() => { setInput(`What are the spiritual and communal benefits of Ramadan that extend beyond fasting, and how do they resonate with the core values of Islam?`) }} className="up-arrow-btn chat-btn" ><ArrowUpwardRoundedIcon /></Button>
                  </div>
                </Col>
                <Col md={6} className="mb-2">
                  <div className="prompt border p-2 rounded-1 position-relative">
                    <p className="system-prompt">As a new Muslim, how should one navigate the complexities of integrating the Five Pillars of Islam into a lifestyle that may not have previously accommodated religious</p>
                    <Button type="button" onClick={() => { setInput(`As a new Muslim, how should one navigate the complexities of integrating the Five Pillars of Islam into a lifestyle that may not have previously accommodated religious`) }} className="up-arrow-btn chat-btn" ><ArrowUpwardRoundedIcon /></Button>
                  </div>
                </Col>
              </Row>
            </Stack>
          </div>
        }
      </div>
      <Grid container className="chat-actions sticky bottom-0 bg-white px-[20px] pb-[12px]" style={{ zIndex: '2' }}>
        <Grid item xs={12} md={10} className="chat-input-group mx-auto">
          <Form onKeyDown={(e) => { (e.key === 'Enter' && !e.shiftKey) && e.preventDefault() }}>
            <Form.Group className="position-relative">
              <Form.Control placeholder="Type your message here..." onChange={(e) => { setInput(e.target.value); }} onKeyUp={(e) => { (e.key === 'Enter' && !e.shiftKey && e.target.value.trim() !== '') && handleSend(e); }} value={input} as="textarea" rows={1} />
              {input.length < 4 ?
                <Button type="button" disabled className="chat-btn" >{spinner ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</Button> :
                <Button type="submit" className="chat-btn" onClick={(e) => { handleSend(e) }}>{spinner ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</Button>
              }
            </Form.Group>
          </Form>
        </Grid>
      </Grid>
    </div>
  )
}

export default OutsideChat;