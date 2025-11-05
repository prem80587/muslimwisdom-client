import { Container, Col, Row, Form, Button } from 'react-bootstrap';
import { BannerSkeleton } from '../../components/frontend/Skeleton';
import ButtonSpinner from '../../components/frontend/ButtonSpinner';
import { TopBanner } from "../../components/frontend/Media";
import { BASEURL, checktoken } from '../../utils/helper';
import Toaster from '../../components/common/Toaster'
import SearchIcon from '@mui/icons-material/Search';
import { useLocation } from "react-router-dom";
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Select from "react-dropdown-select"
import { toast } from "react-toastify";
import axios from 'axios';

const QuaranResearch = () => {
    const location = useLocation()
    const [input, setInput] = useState('')
    const slug = location.pathname.slice(1)
    const [response, setResponse] = useState('')
    const [language, setLanguage] = useState('')
    const [spinner, setSpinner] = useState(false)
    const [bannerImg, setBannerImg] = useState('')
    const [isLoading, setIsLoading] = useState(true)
    const options = [{ value: 'english', text: 'English' }, { value: 'arabic', text: 'عربي' }]
    const pageData = useSelector(state => state.PageSlice).find(item => item.slug === slug)

    const handleSend = (e) => {
        e.preventDefault();
        if (language === '') {
            toast.error('Please select any language!')
            return false;
        }
        setResponse('');
        setSpinner(true);
        axios.post(`${BASEURL}/quaran/${language === 'english' ? 'english' : 'arabic'}/research`, { input, language })
            .then((res) => {
                if (res?.data?.success === true) {
                    setResponse(res.data.data);
                }
                setSpinner(false)
            }).catch((err) => {
                setSpinner(false);
                checktoken(err);
                setResponse('')
                if (err?.response?.data?.error) {
                    toast.error(err.response.data.error);
                }
            })
    }

    useEffect(() => {
        setIsLoading(false);
        setBannerImg(pageData.image)
        // eslint-disable-next-line
    }, [])

    return (
        <div id="QuaranSearch">
            <Toaster />
            <section className="main-sec position-relative py-3">
                {isLoading === false ?
                    <TopBanner
                        banner={bannerImg}
                        leadTitle={`Quranic verses related to this topic`}
                        leadPara={pageData?.subtitle}
                    />
                    : <BannerSkeleton />}
            </section>
            <section className="border-top py-5">
                <Container>
                    <Col lg={8} md={8} sm={10} className="mb-4 m-auto">
                        <div >
                            <Form className="chat-input-group d-flex" onKeyDown={(e) => { (e.key === 'Enter' && !e.shiftKey) && e.preventDefault() }}>
                                <Select
                                    style={{ width: '180px' }}
                                    options={options}
                                    searchable={false}
                                    placeholder="Select Language"
                                    labelField="text"
                                    valueField="value"
                                    onChange={(value) => { setLanguage(value.map(({ value }) => value)[0]); }} className="multiselect-dropdown me-2 language-dropdown" />
                                <Form.Group className="position-relative flex-grow-1">
                                    <Form.Control placeholder="Type your message here..." onChange={(e) => { setInput(e.target.value); }} onKeyUp={(e) => { (e.key === 'Enter' && !e.shiftKey && e.target.value.trim() !== '') && handleSend(e); }} value={input} as="textarea" rows={1} />
                                    {input.length < 4 ?
                                        <Button style={{ width: '34px', height: '34px' }} type="button" disabled className="chat-btn d-flex align-items-center justify-content-center" >{spinner === true ? <ButtonSpinner /> : <SearchIcon />}</Button> :
                                        <Button type="submit" className="chat-btn d-flex align-items-center justify-content-center" onClick={(e) => { handleSend(e) }}>{spinner === true ? <ButtonSpinner /> : <SearchIcon />}</Button>
                                    }
                                </Form.Group>
                            </Form>
                        </div>
                        {response !== "" && <div className='mt-4 ff-jost leading-loose w-100' style={{ whiteSpace: 'break-spaces', wordBreak: 'break-word' }}>{response}</div>}
                    </Col>
                </Container>
            </section>
        </div>
    )
}

export default QuaranResearch;