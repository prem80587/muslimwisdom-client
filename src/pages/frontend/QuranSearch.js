import { Media1, TopBanner } from "../../components/frontend/Media"
import { Fragment, useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import DoneIcon from '@mui/icons-material/Done';
import { useParams } from "react-router-dom";
import { BASEURL } from '../../utils/helper';
import Chip from '@mui/material/Chip';
import axios from 'axios';

const QuranSearch = () => {
    //eslint-disable-next-line
    const { id } = useParams()
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const VideoQuaranResearch = (id) => {
        axios.get(`${BASEURL}/quaran/research/${id}`)
            .then((res) => {
                setData(res.data.data);
                setIsLoading(true)
            }).catch((err) => { setIsLoading(false); setData([]) });
    }

    useEffect(() => {
        id && VideoQuaranResearch(id);
        // eslint-disable-next-line
    }, [])

    return (
        <div id="QuaranSearch">
            <section className="main-sec position-relative py-3">
                <TopBanner leadTitle={'Quaran Search'} banner={data?.video?.banner} />
            </section>
            <section className="border-top py-5">
                <Container>
                    <Row>
                        {isLoading && data?.tags && data?.tags.map((item, index) => (
                            <Fragment key={index}>
                                <Col key={index} md={8} className="mb-4">
                                    {item?.keyword &&
                                        <h4><Chip label={item.keyword} color="success" icon={<DoneIcon />} /></h4>
                                    }
                                    {item?.description &&
                                        (item.type === 'english') ?
                                        <div style={{
                                            whiteSpace: 'break-spaces',
                                            wordBreak: 'break-word'
                                        }}>{item.description.replaceAll(`"[`, '').replaceAll(`]", '`).replaceAll(/【.*?】/g, '')}</div> :
                                        <div style={{
                                            whiteSpace: 'break-spaces',
                                            wordBreak: 'break-word'
                                        }}>{item.description.replaceAll(/【.*?】/g, '')}</div>
                                    }
                                </Col>
                            </Fragment>
                        ))}
                    </Row>
                </Container>
            </section>
        </div>
    )
}

export default QuranSearch;