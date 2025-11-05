import { openModal } from '../../redux/slices/ModalSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Stack, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { Cookies } from 'react-cookie';
import { Avatar } from '@mui/material';
import { Fragment } from 'react';

const AuthorCard = ({ slug, type, thumbnail, title }) => {
    const cookies = new Cookies();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector(state => state.AuthSlice);
    const totalwords = useSelector(state => state.WordCountSlice);
    const userplan = user?.currentplan?.plankey;

    return (
        <Fragment>
            <Card as={Link} to={slug}
                onClick={(e) => {
                    if (!user?.currentplan || !cookies.get('auth')) {
                        e.preventDefault();
                        dispatch(openModal(true));
                    } else if ((userplan === 'scholars_gateway_month' || userplan === 'scholars_gateway_semi' || userplan === 'scholars_gateway_annual')) {
                        e.preventDefault();
                        dispatch(openModal(true));
                    } else {
                        navigate(slug)
                    }
                }}
                className="mx-auto customize-card h-100 border-0 rounded-0 shadow">
                <Card.Body>
                    <div style={{ aspectRatio: "1/1" }}>
                        <Avatar className="mb-4 m-auto h-100 w-100" alt={title} src={thumbnail} sx={{ width: 150, height: 150 }} />
                    </div>
                    <Stack gap={1}>
                        <Stack direction="horizontal" className="votes text-center" gap={2}>
                            {type && <Badge bg="dark" className="text-uppercase rounded-0 m-auto">{type}</Badge>}
                        </Stack>
                    </Stack>
                    {title &&
                        <div className="top-tile mt-2 d-flex">
                            <h6 className="title col text-center">{title}</h6>
                        </div>
                    }
                </Card.Body>
            </Card>
        </Fragment>
    )
}

export default AuthorCard;