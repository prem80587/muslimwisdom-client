import { AppHistoryRequest } from "../../../redux/slices/AppHistorySlice";
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { useNavigate, useParams } from "react-router-dom";
import Toaster from "../../../components/common/Toaster";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../components/common/Loader";
import CopyToClipboard from "react-copy-to-clipboard";
import ico from '../../../assets/images/Logo-ico.png'
import { Alert, Grid } from "@mui/material";
import { Fragment, useEffect } from "react";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";


const History = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { type, id } = useParams()

    const user = useSelector(state => state.AuthSlice)
    const { data: prompts, loading } = useSelector(state => state.AppHistorySlice)

    const handleCopy = (content) => {
        (content) ? toast.success('Content copied to clipboard!') : toast.error('Content not found !');
    };



    useEffect(() => {
        if (type && id) {
            dispatch(AppHistoryRequest({ id, type }))
        }
    }, [navigate])
    return (
        <Fragment>
            {loading && <Loader />}
            <Toaster />
            <Grid container className={`hide-scroll-bar chat-section mt-3`} >
                {prompts.map((item, index) => (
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
                                        <div className="question" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.prompt) }} /></div>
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

                                        <div className="answer-content" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.airesponse.replaceAll(/【.*?】/g, '')) }} />
                                    </div>
                                    {item?._id &&
                                        <div className="d-flex align-items-center justify-content-end mt-1">
                                            <CopyToClipboard text={item.airesponse.replaceAll(/【.*?】/g, '')}>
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
                {!prompts?.length &&
                    <div className="col-12 p-3">
                        <Alert severity="info" variant="filled">Content not available is this project.</Alert>
                    </div>
                }
            </Grid>
        </Fragment>
    )
}

export default History;