import { Alert, Box, IconButton, Tooltip, styled } from '@mui/material';
import { openModal } from '../../redux/slices/ModalSlice';
import { tooltipClasses } from '@mui/material/Tooltip';
import logo from "../../assets/images/Logo-ico.png";
import { icons } from '../../assets/js/icons';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

const { MuiGrid, MuiResearch, MuiArticle, MuiDocumentScanner, MuiTerminal, MuiSchool } = icons

const HtmlTooltip = styled(({ className, ...props }) => (
    <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
        backgroundColor: '#f5f5f9',
        color: 'rgba(0, 0, 0, 0.87)',
        maxWidth: 220,
        fontSize: theme.typography.pxToRem(12),
        border: '1px solid #dadde9',
    },
}));

function InquirerPassSidebar({ closeFun }) {
    const dispatch = useDispatch()

    return (
        <Box id="ChatSidebar" style={{ width: "250px" }} className="h-full free">
            <div className="logo-sec p-4 sticky-sm-top">
                <div className="text-white d-flex align-items-center">
                    <img className="rounded-5" src={logo} alt="img" />
                    <span className="fw-bold" style={{ fontSize: "20px" }}>WisdomChat</span>
                    <IconButton className="text-white flex md:hidden" onClick={closeFun}>{<icons.MuiLogout className="rotate-180" />}</IconButton>
                </div>
            </div>
            <div className="body-sec px-3 d-flex flex-column gap-2">
                <Link className="menu-item p-2 rounded " to="/">
                    <span>{MuiGrid}</span>
                    <span>Home</span>
                </Link>
                <Link className="menu-item p-2 rounded " to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }}>
                    <span>{MuiResearch}</span>
                    <span>Research</span>
                </Link>
                <Link className={`menu-item p-2 rounded second-step`} to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }}>
                    <span>{MuiArticle}</span>
                    <span>Articles</span>
                </Link>
                <Link to={`/`} onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }} className={`menu-item relative third-step p-2 rounded`}>
                    <HtmlTooltip
                        className="d-flex flex-grow-1"
                        placement="right-end"
                        title={<Alert severity="info" className="p-0 px-2">Full chatgpt4 features except DLL</Alert>}
                    >
                        <span>{MuiResearch}</span>
                        <span>WisdomGPT</span>
                    </HtmlTooltip>
                </Link>
                <Link to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }} className={`menu-item relative fourth-step p-2 rounded`}>
                    <HtmlTooltip
                        className="d-flex flex-grow-1"
                        placement="right-end"
                        title={<Alert severity="info" className="p-0 px-2">Upload files and ask questions in any language</Alert>}
                    >
                        <span>{<MuiDocumentScanner />}</span>
                        <span>Doc Reader</span>
                    </HtmlTooltip>
                </Link>
                <Link to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }} className={`menu-item fifth-step p-2 rounded`}>
                    <span>{MuiSchool}</span>
                    <span>Learning Path</span>
                </Link>
                <Link className={`menu-item sixth-step p-2 rounded`} to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }} >
                    <span>{MuiSchool}</span>
                    <span>Featured Scholars</span>
                </Link>
                <Link className={`menu-item sixth-step p-2 rounded`} to="/" onClick={(e) => { e.preventDefault(); dispatch(openModal(true)) }} >
                    <span>{MuiTerminal}</span>
                    <span>Revert Corner</span>
                </Link>
            </div>
        </Box>
    )
}

export default InquirerPassSidebar;