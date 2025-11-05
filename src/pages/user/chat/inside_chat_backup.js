// import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
// import ButtonSpinner from '../../../components/frontend/ButtonSpinner'
// import { BASEURL, checktoken, headers } from "../../../utils/helper"
// import { Fragment, useRef, useState, useEffect } from "react"
// import Toaster from '../../../components/common/Toaster'
// import { Stack, Button, Form } from "react-bootstrap"
// import ico from '../../../assets/images/Logo-ico.png'
// import logo from '../../../assets/images/logo_blue.png'
// import ProjectComponent from './ProjectComponent'
// import { useSelector } from "react-redux"
// import { toast } from "react-toastify"
// import DOMPurify from 'dompurify'
// import axios from 'axios'

// const InsideChat = () => {
//     const chatBlock = useRef();
//     const [chat, setChat] = useState([]);
//     const [input, setInput] = useState('');
//     const [spinner, setSpinner] = useState(false)
//     const user = useSelector(state => state.AuthSlice)
//     const project = useSelector(state => state.ProjectSlice)

//     const scrollChat = () => {
//         setTimeout(function () {
//             const objDiv = chatBlock.current;
//             if (objDiv !== null && objDiv !== undefined) {
//                 objDiv.scrollTo({ top: objDiv.scrollHeight, left: 0, behavior: "smooth" });
//             }
//         })
//     }

//     const handleSend = (e) => {
//         e.preventDefault();
//         setInput('')
//         setSpinner(true);
//         setChat([...chat, { role: 'user', prompt: input }]);
//         axios.post(`${BASEURL}/user/inside/chats`, { content: input }, {
//             headers: headers()
//         }).then((res) => {
//             // setInput('')
//             scrollChat()
//             if (res.data.data.length > 0) {
//                 const saveprompt = {
//                     prompt: input,
//                     type: 'inside',
//                     airesponse: JSON.stringify(res.data.data),
//                     project: project._id,
//                 };
//                 SaveChatHistory(saveprompt);
//                 scrollChat()
//             } else {
//                 setChat([...chat, { role: 'user', prompt: input }, { airole: 'assistant', airesponse: 'Oops content does not exist!', error: true }]);
//                 scrollChat()
//             }
//             setSpinner(false)
//         }).catch((err) => {
//             setSpinner(false);
//             checktoken(err);
//             if (err?.response?.data?.error) {
//                 toast.error(err.response.data.error);
//             }
//         })
//     }

//     const SaveChatHistory = (data) => {
//         axios.post(`${BASEURL}/user/create/chat/history`, data, {
//             headers: headers()
//         }).then((res) => {
//             if (res?.data?.success === true) {
//                 setChat(res.data.data)
//                 scrollChat()
//             }
//         }).catch((err) => {
//             checktoken(err)
//         })
//     }

//     const InsideProjectPrompts = (id) => {
//         axios.get(`${BASEURL}/user/project/inside/${id}/prompts`, {
//             headers: headers()
//         }).then((res) => {
//             if (res?.data?.success === true) {
//                 setChat(res.data.data)
//                 scrollChat()
//             }
//         }).catch((err) => {
//             setChat([])
//             checktoken(err)
//         })
//     }

//     useEffect(() => {
//         if (Object.keys(project).length > 0) {
//             InsideProjectPrompts(project._id)
//         }

//         //eslint-disable-next-line
//     }, [project])

//     return (
//         <div className="d-flex flex-column pb-4" style={{ height: '75vh' }}>
//             <ProjectComponent />
//             <Toaster />
//             <div id="chat-body" className={`col-md-9 mx-auto d-flex flex-column flex-grow-1 chat-block h-100 overflow-auto`} ref={chatBlock}>
//                 {chat.length > 0 ?
//                     <div className={`mt-auto hide-scroll-bar chat-section mb-sm-3 pt-2 ${chat.length > 0 ? 'd-flex justify-content-end flex-column' : ''}`} >
//                         {chat.map((item, index) => {
//                             return (
//                                 <Fragment key={index}>
//                                     {(item.role === 'user' && item.prompt !== "") &&
//                                         <div className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start ${item.promptrole} w-100`}>
//                                             <div className="d-flex ms-auto flex-grow-1 align-items-start">
//                                                 <div className='d-block'>
//                                                     <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2">
//                                                         {user.firstname.split('')[0]}
//                                                         {user.lastname.split('')[0]}
//                                                     </span>
//                                                 </div>
//                                                 <div className='leading-loose w-100' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word' }}>
//                                                     <div className="question" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.prompt.replaceAll('\\n', '').replaceAll('<br>', '')) }} /></div>
//                                             </div>
//                                         </div>
//                                     }

//                                     {item.airole === 'assistant' &&
//                                         <div className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start w-100 answer`}>
//                                             <div className='d-block'>
//                                                 <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2 p-1">
//                                                     <img className="w-100 h-100" src={ico} alt="ico" />
//                                                 </span>
//                                             </div>
//                                             <div className='d-block flex-grow-1 answer-div'>
//                                                 {(item.type === 'inside' && JSON.parse(item.airesponse).length > 0) &&
//                                                     JSON.parse(item.airesponse).map((item, index) => (
//                                                         <Fragment key={index}>
//                                                             {(item.type === 'video') &&
//                                                                 <div className='mb-3 leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
//                                                                     <h5>{item?.title}</h5>
//                                                                     <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.description.slice(0, 50)) }} />
//                                                                     <a rel="noreferrer" target="_blank" href={`/videos/${item?.slug}`} >{`${window.location.origin}/videos/${item.slug}`}</a>
//                                                                 </div>
//                                                             }
//                                                             {(item.episode !== null && item.type === 'series' && !item.isSeries) &&
//                                                                 <div className='mb-3 leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
//                                                                     <h5>{item?.title}</h5>
//                                                                     <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.description.slice(0, 50)) }} />
//                                                                     <a rel="noreferrer" target="_blank" href={`/episodes/${item?.slug}`} >{`${window.location.origin}/episodes/${item.slug}`}</a>
//                                                                 </div>
//                                                             }
//                                                             {(item.isSeries === true) &&
//                                                                 <div className='mb-3 leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
//                                                                     <h5>{item?.title}</h5>
//                                                                     <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.description.slice(0, 50)) }} />
//                                                                     <a rel="noreferrer" target="_blank" href={`/seriesitem/${item?.slug}`} >{`${window.location.origin}/seriesitem/${item.slug}`}</a>
//                                                                 </div>
//                                                             }
//                                                             {(item.type === undefined) &&
//                                                                 <div className='mb-3 leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
//                                                                     <h5>{item?.title}</h5>
//                                                                     <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.description.slice(0, 50)) }} />
//                                                                     <a rel="noreferrer" target="_blank" href={`/user/chat/prompt/${item?._id}`} >{`${window.location.origin}/user/chat/prompt/${item._id}`}</a>
//                                                                 </div>
//                                                             }
//                                                         </Fragment>
//                                                     ))
//                                                 }
//                                                 {(item.error === true) &&
//                                                     <div className='mb-3 leading-loose text-danger' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
//                                                         <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.airesponse) }} />
//                                                     </div>
//                                                 }
//                                             </div>
//                                         </div>
//                                     }
//                                 </Fragment>
//                             )
//                         })}
//                     </div> :
//                     <div className="h-100">
//                         <Stack className="h-100">
//                             <div className="text-center col">
//                                 <div className="h-100 d-grid" style={{ placeItems: "center" }}>
//                                     <div>
//                                         <img src={logo} alt="logo" style={{ maxWidth: "100px" }} className="object-fit-contain w-100 h-100" />
//                                         <h2 className="mt-3">How can I help you today?</h2>
//                                     </div>
//                                 </div>
//                             </div>
//                         </Stack>
//                     </div>
//                 }
//             </div>
//             <div className="col-md-9 mx-auto chat-actions sticky-bottom bg-white mb-3" style={{ zIndex: '2' }}>
//                 <div className="chat-input-group">
//                     <Form onKeyDown={(e) => { (e.key === 'Enter' && !e.shiftKey) && e.preventDefault() }}>
//                         <Form.Group className="position-relative">
//                             <Form.Control placeholder="Type your message here..." onChange={(e) => { setInput(e.target.value); }} onKeyUp={(e) => { (e.key === 'Enter' && !e.shiftKey && e.target.value.trim() !== '') && handleSend(e); }} value={input} as="textarea" rows={1} />
//                             {input.length < 4 ?
//                                 <Button type="button" disabled className="chat-btn" ><ArrowUpwardRoundedIcon /></Button> :
//                                 <Button type="submit" className="chat-btn" onClick={(e) => { handleSend(e) }}>{spinner === true ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</Button>
//                             }
//                         </Form.Group>
//                     </Form>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default InsideChat;


import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import ButtonSpinner from '../../../components/frontend/ButtonSpinner'
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import { Fragment, useRef, useState, useEffect } from "react"
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { openModal } from '../../../redux/slices/ModalSlice'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import Toaster from '../../../components/common/Toaster'
import logo from '../../../assets/images/logo_blue.png'
import { Stack, Button, Form } from "react-bootstrap"
import ico from '../../../assets/images/Logo-ico.png'
import ProjectComponent from './ProjectComponent'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import DOMPurify from 'dompurify'
import axios from 'axios'
import { addWord } from '../../../redux/slices/WordCountSlice'

const InsideChat = () => {
    const chatBlock = useRef();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [chat, setChat] = useState([]);
    const [input, setInput] = useState('');
    const [spinner, setSpinner] = useState(false)
    const user = useSelector(state => state.AuthSlice)
    const project = useSelector(state => state.ProjectSlice)
    const totalwords = useSelector(state => state.WordCountSlice)
    const userplan = user?.currentplan?.plankey;
    const userstatus = user?.currentplan?.status;

    const handleCopy = (content) => {
        (content) ? toast.success('Content copied to clipboard!') : toast.error('Content not found !');
    }

    const scrollChat = () => {
        setTimeout(function () {
            const objDiv = chatBlock.current;
            if (objDiv !== null && objDiv !== undefined) {
                objDiv.scrollTo({ top: objDiv.scrollHeight, left: 0, behavior: "smooth" });
            }
        })
    }

    const handleSend = (e) => {
        e.preventDefault();
        WordCounter();
        const userplan = user?.currentplan?.plankey;
        const userstatus = user?.currentplan?.status;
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

        setInput('')
        setSpinner(true);
        setChat([...chat, { role: 'user', prompt: input }]);
        scrollChat()
        axios.post(`${BASEURL}/user/inside/chats`, { content: input }, {
            headers: headers()
        }).then((res) => {
            scrollChat()
            if (res.data.data.length > 0) {
                const saveprompt = {
                    prompt: input,
                    type: 'inside',
                    airesponse: res.data.data,
                    project: project._id,
                };
                SaveChatHistory(saveprompt);
                scrollChat()
            } else {
                setChat([...chat, { role: 'user', prompt: input }, { airole: 'assistant', airesponse: 'Oops content does not exist!', error: true }]);
                scrollChat()
            }
            setSpinner(false)
        }).catch((err) => {
            setSpinner(false);
            checktoken(err);
            if (err?.response?.data?.error) {
                toast.error(err.response.data.error);
            }
        })
    }

    const SaveChatHistory = (data) => {
        axios.post(`${BASEURL}/user/create/chat/history`, data, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                setChat(res.data.data)
                scrollChat()
            }
            WordCounter()
        }).catch((err) => {
            checktoken(err)
        })
    }

    const InsideProjectPrompts = (id) => {
        axios.get(`${BASEURL}/user/project/inside/${id}/prompts`, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                setChat(res.data.data)
                scrollChat()
            }
        }).catch((err) => {
            setChat([])
            checktoken(err)
        })
    }

    const WordCounter = () => {
        axios.get(`${BASEURL}/admin/counter`, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                dispatch(addWord(res.data.data))
            }
        }).catch((err) => {
            checktoken(err)
        })
    }

    useEffect(() => {
        WordCounter()

        if (Object.keys(project).length > 0) {
            if (!user?.currentplan) {
                navigate('/user/chat/outside')
            } else if (userplan === 'inquirers_pass_month' || userplan === 'inquirers_pass_semi' || userplan === 'inquirers_pass_annual') {
                navigate('/user/chat/outside')
            } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'wisdom_weaver_month' || userplan === 'wisdom_weaver_annual' || userplan === 'wisdom_weaver_semi')) {
                navigate('/user/chat/outside')
            } else if (totalwords > 6000 && userstatus === 'trialing' && (userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
                navigate('/user/chat/outside')
            } else {
                InsideProjectPrompts(project._id)
            }
        }

        //eslint-disable-next-line
    }, [project])

    return (
        <div className="d-flex flex-column pb-4" style={{ height: '75vh' }}>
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
            <div id="chat-body" className={`col-md-9 mx-auto d-flex flex-column flex-grow-1 chat-block h-100 overflow-auto`} ref={chatBlock}>
                {chat.length > 0 ?
                    <div className={`mt-auto hide-scroll-bar chat-section mb-sm-3 pt-2 ${chat.length > 0 ? 'd-flex justify-content-end flex-column' : ''}`} >
                        {chat.map((item, index) => {
                            return (
                                <Fragment key={index}>
                                    {(item.role === 'user' && item.prompt !== "") &&
                                        <div className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start ${item.promptrole} w-100`}>
                                            <div className="d-flex ms-auto flex-grow-1 align-items-start">
                                                <div className='d-block'>
                                                    <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2">
                                                        {user.firstname.split('')[0]}
                                                        {user.lastname.split('')[0]}
                                                    </span>
                                                </div>
                                                <div className='leading-loose w-100' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word' }}>
                                                    <div className="question" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.prompt.replaceAll('\\n', '').replaceAll('<br>', '')) }} /></div>
                                            </div>
                                        </div>
                                    }

                                    {item.airole === 'assistant' &&
                                        <div className={`chat-response mx-auto p-2 p-sm-3 mb-2 d-flex align-items-start w-100 answer`}>
                                            <div className='d-block'>
                                                <span className="prompt-small-icon d-flex align-items-center justify-content-center text-uppercase fw-bold me-2 p-1">
                                                    <img className="w-100 h-100" src={ico} alt="ico" />
                                                </span>
                                            </div>
                                            <div className='d-block flex-grow-1 answer-div'>
                                                {(item.type === 'inside') &&
                                                    <Fragment>
                                                        <div className='mb-3 leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
                                                            <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.airesponse.replaceAll('following websites', 'following links')).replaceAll("GPT-3", "GPT-4").replaceAll("gpt-3", "GPT-4").replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$2</a>') }} style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }} />
                                                        </div>
                                                        <div className="d-flex align-items-center justify-content-end mt-1">
                                                            <CopyToClipboard text={item.airesponse}>
                                                                <button className="btn p-0 d-flex align-items-center like-btns me-2" onClick={() => handleCopy(item.airesponse)}>
                                                                    <ContentCopyIcon className="me-1" /> Copy
                                                                </button>
                                                            </CopyToClipboard>
                                                        </div>
                                                    </Fragment>}
                                                {(item.error === true) &&
                                                    <div className='mb-3 leading-loose text-danger' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>
                                                        <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item?.airesponse.replaceAll("GPT-3", "GPT-4").replaceAll("gpt-3", "GPT-4")) }} />
                                                    </div>
                                                }
                                            </div>
                                        </div>
                                    }
                                </Fragment>
                            )
                        })}
                    </div> :
                    <div className="h-100">
                        <Stack className="h-100">
                            <div className="text-center col">
                                <div className="h-100 d-grid" style={{ placeItems: "center" }}>
                                    <div>
                                        <img src={logo} alt="logo" style={{ maxWidth: "100px" }} className="object-fit-contain w-100 h-100" />
                                        <h2 className="mt-3">How can I help you today?</h2>
                                    </div>
                                </div>
                            </div>
                        </Stack>
                    </div>
                }
            </div>
            <div className="col-md-9 mx-auto chat-actions sticky-bottom bg-white mb-3" style={{ zIndex: '2' }}>
                <div className="chat-input-group">
                    <Form onKeyDown={(e) => { (e.key === 'Enter' && !e.shiftKey) && e.preventDefault() }}>
                        <Form.Group className="position-relative">
                            <Form.Control placeholder="Type your message here..." onChange={(e) => { setInput(e.target.value); }} onKeyUp={(e) => { (e.key === 'Enter' && !e.shiftKey && e.target.value.trim() !== '') && handleSend(e); }} value={input} as="textarea" rows={1} />
                            {input.length < 4 ?
                                <Button type="button" disabled className="chat-btn" >{spinner === true ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</Button> :
                                <Button type="submit" className="chat-btn" onClick={(e) => { handleSend(e) }}>{spinner === true ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</Button>
                            }
                        </Form.Group>
                    </Form>
                </div>
            </div>
        </div>
    )
}

export default InsideChat;