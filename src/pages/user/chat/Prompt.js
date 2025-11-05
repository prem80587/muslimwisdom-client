import { BASEURL, checktoken, headers } from "../../../utils/helper"
import Toaster from '../../../components/common/Toaster'
import { Row, Col, Card } from "react-bootstrap"
import { Skeleton, Stack } from '@mui/material'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import DOMPurify from 'dompurify';
import axios from 'axios'

const Prompt = () => {
    const { id } = useParams()
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [isLoader, setIsLoader] = useState(true)

    const FeaturedAuthor = (id) => {
        setIsLoader(true)
        axios.get(`${BASEURL}/user/featured/contents/${id}`, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                setTitle(res?.data?.data?.title);
                setContent(res?.data?.data?.description);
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

    useEffect(() => {
        id && FeaturedAuthor(id);
    }, [id])

    return (
        <div id="featured-schollar" className="p-3" style={{ height: '100vh' }}>
            <Toaster />
            {isLoader === true &&
                <Row>
                    <Col md={12} className="m-auto mb-3">
                        <Stack spacing={1}>
                            <Skeleton variant="text" sx={{ fontSize: '3rem' }} />
                            <Skeleton variant="text" sx={{ fontSize: '3rem' }} />
                            <Skeleton variant="rounded" height={200} />
                        </Stack>
                    </Col>
                </Row>
            }
            {(title !== "" && content !== "" && isLoader === false) &&
                <Row>
                    <Col md={12} className="m-auto mb-3">
                        <Card>
                            <Card.Title className="p-3 m-0 border-bottom">
                                <h3 className="m-0">{title}</h3>
                            </Card.Title>
                            <Card.Body>
                                <div className="question" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }} />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            }
        </div >
    )

}
export default Prompt;