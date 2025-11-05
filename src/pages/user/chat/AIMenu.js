import StarRateRoundedIcon from '@mui/icons-material/StarRateRounded';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import TimelapseIcon from '@mui/icons-material/Timelapse';
import TranslateIcon from '@mui/icons-material/Translate';
import SummarizeIcon from '@mui/icons-material/Summarize';
import ScienceIcon from '@mui/icons-material/Science';
import { Link } from 'react-router-dom';
import { Stack } from 'react-bootstrap';
import { Fragment } from 'react'

const AIMenu = () => {
    return (
        <Fragment>
            <Stack gap={3} className="user-library-menu">
                <Link to={`/user/chat`} className="custom-btn1">
                    <EmojiObjectsIcon />
                    <span className="title-t1">Wise Philosopher</span>
                </Link>
                <Link to="/user/chat" className="custom-btn1">
                    <StarRateRoundedIcon />
                    <span className="title-t1">Wise Mystic</span>
                </Link>
                <Link to="/user/chat" className="custom-btn1">
                    <SummarizeIcon />
                    <span className="title-t1">Summarize Articles</span>
                </Link>
                <Link to="/user/chat" className="custom-btn1">
                    <TranslateIcon />
                    <span className="title-t1">Translate Articles</span>
                </Link>
                <Link to="/user/chat" className="custom-btn1">
                    <LocalLibraryIcon />
                    <span className="title-t1">Learning Path</span>
                </Link>
                <Link to="/user/chat" className="custom-btn1">
                    <ScienceIcon />
                    <span className="title-t1">Start a Research</span>
                </Link>
            </Stack>
        </Fragment>
    )
}

export default AIMenu;