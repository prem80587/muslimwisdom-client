import { Media1, TopBanner } from "../../components/frontend/Media"
import { Fragment, useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { useParams } from "react-router-dom";
import { BASEURL } from '../../utils/helper';
import axios from 'axios';

const WatchCritique = ()=>{
    //eslint-disable-next-line
    const {id} = useParams()
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const GetWatchCritiqueItems = (id)=>{
        axios.get(`${BASEURL}/watch/critiques/${id}`)
        .then((res) => {
            setData(res.data.data);
            setIsLoading(true)
        }).catch((err) => {setIsLoading(false);setData([])});
    }

    useEffect(() => {
        id && GetWatchCritiqueItems(id);
    // eslint-disable-next-line
    }, [])

    return (
        <div id="WatchCritique">
            <section className="main-sec position-relative py-3">
                <TopBanner leadTitle={'Watch Critiques'} />
            </section>
            <section className="border-top py-5">
                <Container>
                <Row>
                    {isLoading && data && data?.map((item, index) => (
                        <Fragment key={index}>
                            <Col key={index} lg={3} md={6} className="mb-4">
                                <Media1
                                slug={`${item?.videoinfo?.type === 'video' ? '/videos/' : '/episodes/'}${item?.videoinfo?.slug}`}
                                thumbnail={item?.videoinfo?.thumbnail}
                                title={item?.videoinfo?.title}
                                duration={item?.videoinfo?.duration}
                                type={item?.videoinfo?.type}
                                author={item?.videoinfo?.author}
                                />
                            </Col>
                        </Fragment>
                    ))}
                </Row>
                </Container>
            </section>
        </div>
    )
}

export default WatchCritique;