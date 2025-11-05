import { VideoSkeleton } from "../../../components/frontend/Skeleton"
import { BASEURL, checktoken, headers } from "../../../utils/helper"
import AuthorCard from '../../../components/frontend/AuthorCard'
import Toaster from '../../../components/common/Toaster'
import { Grid, Container } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react"
import { Row, Col } from "react-bootstrap"
import { useSelector } from "react-redux"
import { toast } from "react-toastify"
import axios from 'axios'

const FeaturedScholars = () => {
    const navigate = useNavigate()
    const [authors, setAuthors] = useState([])
    const [isLoader, setIsLoader] = useState(true)
    const user = useSelector(state => state.AuthSlice)
    const totalwords = useSelector(state => state.WordCountSlice)

    const FeaturedAuthor = () => {
        setIsLoader(true)
        axios.get(`${BASEURL}/user/featured/authors`, {
            headers: headers()
        }).then((res) => {
            if (res?.data?.success === true) {
                setAuthors(res?.data?.data);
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
            FeaturedAuthor();
        }
        // FeaturedAuthor();
    }, [])

    return (
        <div id="featured-schollar" className="p-3" style={{ height: '100vh' }}>
            <Toaster />
            {isLoader === true &&
                <Container>
                    <Grid container rowSpacing={3} columnSpacing={2}>
                        <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                            <VideoSkeleton />
                        </Grid>
                        <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                            <VideoSkeleton />
                        </Grid>
                        <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                            <VideoSkeleton />
                        </Grid>
                        <Grid item xs={6} sm={6} md={4} lg={3} className="mb-4">
                            <VideoSkeleton />
                        </Grid>
                    </Grid>
                </Container>
            }
            <Container>
                <Grid container rowSpacing={3} columnSpacing={2}>
                    {(authors?.length > 0 && isLoader === false) && authors.map((item, index) => {
                        return (
                            <Grid key={index} item xs={6} sm={6} md={4} lg={3} className="mb-4">
                                <AuthorCard
                                    slug={`/author/${item.slug}`}
                                    thumbnail={item.image}
                                    title={item.name}
                                    type={'author'}
                                />
                            </Grid>
                        )
                    })}
                </Grid>
            </Container>
        </div>
    )
}

export default FeaturedScholars;