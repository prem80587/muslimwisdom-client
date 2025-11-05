import { SaveArticleHistory } from '../../../../redux/slices/ArticleProjectSlice'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import { WordCountRequest } from '../../../../redux/slices/WordCountSlice'
import ButtonSpinner from '../../../../components/frontend/ButtonSpinner'
import { BASEURL, checktoken, headers } from "../../../../utils/helper"
import { Fragment, useEffect, useMemo, useRef, useState } from "react"
import { SaveScrapReq } from '../../../../redux/slices/SaveScrapSlice'
import { Box, Autocomplete, TextField, Button } from '@mui/material'
import { GET_SCRAPE_REQ } from '../../../../redux/saga/sagaConst'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import Toaster from '../../../../components/common/Toaster'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ico from '../../../../assets/images/Logo-ico.png'
import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from 'react-router-dom'
import ProjectComponent from '../ProjectComponent'
import { Form } from "react-bootstrap"
import BButton from "react-bootstrap/Button"
import { toast } from "react-toastify"
import DOMPurify from 'dompurify'

const Reader = () => {
    const chatBlock = useRef();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [file, setFile] = useState('')
    const [link, setLink] = useState('')
    const [chat, setChat] = useState([]);
    const [input, setInput] = useState('');
    const [spinner, setSpinner] = useState(false)
    const user = useSelector(state => state.AuthSlice)
    const totalwords = useSelector(state => state.WordCountSlice)
    const { data: files } = useSelector(state => state.ScrapeSlice)
    const { data: project } = useSelector(state => state.DocProjectSlice)

    let allLink, allFile
    if (files) {
        allLink = files.filter((item) => item.type === 'link')
        allFile = files.filter((item) => item.type === 'file')
    }

    const handleCopy = (content) => {
        (content) ? toast.success('Response copied to clipboard!') : toast.error('Response not found !');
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
        if (file === '' && link === '') {
            toast.error('Please select trained file or links from the top corner!')
            return false;
        }
        setInput('');
        setSpinner(true);
        setChat([...chat, { role: 'user', prompt: input }]);
        try {
            scrollChat();

            const message = JSON.stringify({ id: link ? link : file, input: input });
            const response = await fetch(`${BASEURL}/user/scrap/chat`, {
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

            scrollChat()
            dispatch(SaveArticleHistory({ prompt: input, type: 'doc', airesponse: aiRes, project: project._id }))
            dispatch(SaveScrapReq({ prompt: input, airesponse: aiRes }))
            dispatch(WordCountRequest())
            scrollChat()
            setSpinner(false)
        } catch (err) {
            setSpinner(false);
            checktoken(err);
            if (err?.response?.data?.error) {
                toast.error(err.response.data.error);
            }
        }
    }

    useMemo(() => {
        setChat([])
        return chat;
    }, [project])

    useEffect(() => {
        dispatch(WordCountRequest())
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
            dispatch({ type: GET_SCRAPE_REQ, payload: "" })
        }

        //eslint-disable-next-line
    }, [])

    return (
        <div className="d-flex flex-column pb-4" style={{
            height: `${window.innerWidth < 600 ? '90vh' : '75vh'}`
        }}>
            <ProjectComponent />
            <Toaster />
            <div className="d-flex align-items-start justify-content-between py-2 px-3 flex-wrap">
                <div>
                    <h5 className='mb-1'>WisdomChat</h5>
                    <p className='m-0'>We answer any Question about your uploaded link/document.</p>
                </div>
                <div className='d-flex flex-wrap'>
                    {files &&
                        <div className="d-flex gap-1 flex-wrap">
                            <Box sx={{ width: 200 }}>
                                <Autocomplete
                                    fullWidth
                                    name="file"
                                    size="small"
                                    id="trained-link"
                                    options={allLink}
                                    clearOnBlur={false}
                                    value={link ? null : file}
                                    defaultValue={null}
                                    getOptionLabel={(option) => option?.[option?.type] ?? ""}
                                    // getOptionLabel={(option) => console.log(option)}
                                    getOptionKey={(option) => option?._id}
                                    renderInput={(params) => (
                                        <TextField {...params} placeholder="Trained File" />
                                    )}
                                    onChange={(_, val) => {
                                        setFile("");
                                        setLink(val?._id);
                                    }}
                                />
                            </Box>
                            <Box sx={{ width: 200 }}>
                                <Autocomplete
                                    fullWidth
                                    name="file"
                                    size="small"
                                    id="trained-file"
                                    clearOnBlur={false}
                                    options={allFile}
                                    value={file ? null : link}
                                    defaultValue={null}
                                    getOptionLabel={(option) => (option?.name ? option?.name : option?.title) || ""}
                                    getOptionKey={(option) => option?._id}
                                    renderInput={(params) => (
                                        <TextField {...params} placeholder="Trained File" />
                                    )}
                                    onChange={(_, val) => {
                                        setLink("");
                                        setFile(val?._id);
                                    }}
                                />
                            </Box>

                            <Button LinkComponent={Link} to="/user/chat/scrapping" startIcon={<ArrowBackIcon />} className="bg-primary-light hover:bg-primary-main text-white px-3">go back</Button>
                        </div>
                    }
                </div>
            </div>

            <div id="chat-body" className={`col-md-9 mx-auto d-flex flex-column flex-grow-1 chat-block h-100 overflow-auto`} ref={chatBlock}>
                {chat.length > 0 &&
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
                                                <div className='leading-loose' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word', fontWeight: 500 }}>

                                                    <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.airesponse) }} />
                                                </div>
                                                <div className="d-flex align-items-center justify-content-end mt-1">
                                                    <CopyToClipboard text={item.airesponse}>
                                                        <button className="btn p-0 d-flex align-items-center like-btns me-2" onClick={() => handleCopy(item.airesponse)}>
                                                            <ContentCopyIcon className="me-1" /> Copy
                                                        </button>
                                                    </CopyToClipboard>
                                                </div>

                                            </div>
                                        </div>
                                    }
                                </Fragment>
                            )
                        })}
                    </div>
                }
            </div>
            <div className="col-sm-11 col-md-9 mx-auto chat-actions sticky-bottom bg-white mb-3" style={{ zIndex: '2' }}>
                <div className="chat-input-group w-100">
                    <Form onKeyDown={(e) => { (e.key === 'Enter' && !e.shiftKey) && e.preventDefault() }}>
                        <Form.Group className="position-relative">
                            <Form.Control placeholder="Type your message here..." onChange={(e) => { setInput(e.target.value); }} onKeyUp={(e) => { (e.key === 'Enter' && !e.shiftKey && e.target.value.trim() !== '') && handleSend(e); }} value={input} as="textarea" rows={1} />
                            {input.length < 4 ?
                                <BButton type="button" disabled className="chat-btn" >{spinner === true ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</BButton> :
                                <BButton type="submit" className="chat-btn" onClick={(e) => { handleSend(e) }}>{spinner === true ? <ButtonSpinner /> : <ArrowUpwardRoundedIcon />}</BButton>
                            }
                        </Form.Group>
                    </Form>
                </div>
            </div>
        </div>
    )

}
export default Reader;
