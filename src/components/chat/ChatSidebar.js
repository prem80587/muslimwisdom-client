import { checktoken, BASEURL, headers } from '../../utils/helper';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from "../../assets/images/Logo-ico.png";
import CustomTooltip from '../common/CustomTooltip';
import AnimateHeight from 'react-animate-height';
import { Box, IconButton } from '@mui/material';
import { icons } from '../../assets/js/icons';
import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import axios from 'axios';

const { MuiGrid, MuiUpArrow, MuiDownArrow, MuiResearch, MuiArticle,
  MuiHistory, MuiDocumentScanner, MuiTerminal, MuiSchool } = icons

function ChatSidebar({ closeFun }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [input, setInput] = useState('');
  const [height2, setHeight2] = useState(0);
  const [prompts, setPompts] = useState([]);

  const FeaturedContent = () => {
    axios.get(`${BASEURL}/user/featured/content/list`, {
      headers: headers()
    }).then((res) => {
      if (res.data.success === true) {
        setPompts(res.data.data)
      }
    }).catch((err) => { checktoken(err) })
  }

  const SearchPromptForUser = () => {
    if (input === '') {
      setPompts([])
      FeaturedContent()
    } else {
      setPompts([])
      axios.get(`${BASEURL}/user/search/featured/content?text=${input}`, {
        headers: headers()
      }).then((res) => {
        if (res.data.success === true) {
          setPompts(res.data.data)
        }
      }).catch((err) => { checktoken(err) })
    }
  }

  useEffect(() => { FeaturedContent() }, [navigate])

  return (
    <Box id="ChatSidebar" style={{ width: "250px" }} className="h-full">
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
        <CustomTooltip title="Ask any question about the contents of inside the platform" arrow placement="right" content={<Link to={`/user/chat/inside`} className={`menu-item relative w-100 p-2 rounded-0`}>
          <span>{MuiResearch}</span>
          <span>Inside Muslimwisdom </span>
          <small className="tag-text d-flex align-items-center">Beta</small>
        </Link>} />
        <Link className={`menu-item p-2 rounded second-step ${pathname === '/user/chat/articles' && 'active'}`} to="articles">
          <span>{MuiArticle}</span>
          <span>Articles</span>
        </Link>
        <CustomTooltip title="Full chatgpt4 features except DLL" arrow placement="right" content={<Link to={`/user/chat/outside`} className={`menu-item relative third-step p-2 rounded ${pathname === '/user/chat/outside' && 'active'}`}>
          <span>{MuiResearch}</span>
          <span>WisdomGPT</span>
        </Link>} />
        <CustomTooltip title="Upload files and ask questions in any language" arrow placement={'right'} content={<Link to="/user/chat/scrapping" className={`menu-item relative fourth-step p-2 rounded ${pathname === '/user/chat/scrapping' && 'active'}`}>
          <span>{<MuiDocumentScanner />}</span>
          <span>Doc Reader</span>
        </Link>} />
        <Link to={`/user/chat/projects`} className={`menu-item relative p-2 rounded-0 ${pathname === '/user/chat/projects' && 'active'}`}>
          <span>{MuiHistory}</span>
          <span>Projects pool</span>
        </Link>
        <Link to="/user/chat/learning-path" className={`menu-item fifth-step p-2 rounded ${pathname === '/user/chat/learning-path' && 'active'}`}>
          <span>{MuiSchool}</span>
          <span>Learning Path</span>
        </Link>
        <Link className={`menu-item sixth-step p-2 rounded ${pathname === '/user/chat/featured' && 'active'}`} to="/user/chat/featured" >
          <span>{MuiSchool}</span>
          <span>Featured Scholars</span>
        </Link>
        <div className="seventh-step"
          onMouseLeave={() => setHeight2(0)}
        >
          <Button
            aria-expanded={height2 !== 0}
            aria-controls="example-panel"
            className="accor-btn menu-item p-2 rounded w-100"
            onClick={() => setHeight2(height2 === 0 ? 'auto' : 0)}
          >
            <div className="d-flex w-100w-100">
              <span>{MuiTerminal}</span>
              <span className="col flex-grow-1">Revert Corner</span>
              {height2 === 0 ? <span>{MuiDownArrow}</span> : <span>{MuiUpArrow}</span>}
            </div>
          </Button>
          <AnimateHeight
            id="example-panel"
            duration={500}
            className="accor"
            height={height2}
          >
            <div className="d-flex">
              <input type="text" placeholder="Search prompts" className='mb-2 form-control' onChange={(e) => { setInput(e.target.value) }} onKeyUp={(e) => { SearchPromptForUser() }} />
            </div>
            {prompts.length > 0 && prompts.map((item, index) => (
              <Link key={index} to={`/user/chat/prompt/${item._id}`} className={`menu-item w-100 p-2 rounded-0 border-bottom `}>
                <span>{MuiArticle}</span>
                <span>{item.title}</span>
              </Link>
            ))}
          </AnimateHeight>
        </div>
      </div>
    </Box>
  )
}

export default ChatSidebar;