import ChatSidebarInquirerPassSidebar from './InquirerPassSidebar';
import { headers, checktoken } from '../../utils/helper';
import { Box, Drawer, IconButton } from '@mui/material';
import { addAuth } from '../../redux/slices/AuthSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Fragment, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { icons } from '../../assets/js/icons';
import { Outlet } from "react-router-dom";
import ChatSidebar from './ChatSidebar';
import { Cookies } from 'react-cookie';
import Header from './Header';
import axios from 'axios';

const ChatLayout = () => {
  const cookies = new Cookies();
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cookie = cookies.get('auth');
  const [open, setOpen] = useState(false)
  const [width, setWidth] = useState(1200)
  const user = useSelector(state => state.AuthSlice)

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/admin/verification`, {
      headers: headers()
    }).then((res) => {
      if (res.data?.success === true) {
        if (res.data?.data === 'user' && res.data?.data !== 'admin' && cookie !== null && cookie !== undefined) {
          dispatch(addAuth(res.data.user))
          return true;
        }
        if ((res.data?.data === 'admin' || res.data?.data === 'superadmin') && res.data?.data !== 'user' && cookie !== null && cookie !== undefined) {
          return navigate('/admin');
        }
      }
    }).catch((err) => {
      checktoken(err);
    })

    //eslint-disable-next-line
  }, [cookie, navigate]);

  useEffect(() => {
    setWidth(window.innerWidth)
    window.addEventListener("resize", (e) => {
      setWidth(e.target.innerWidth);
    })
  }, [])

  return (
    <Fragment>
      <Box id="Chat">
        {width > 900 ?
          <div className="chat-sidebar overflow-auto">
            {!user?.currentplan || (user?.currentplan?.plankey === 'inquirers_pass_month' || user?.currentplan?.plankey === 'inquirers_pass_semi' || user?.currentplan?.plankey === 'inquirers_pass_annual') ? <ChatSidebarInquirerPassSidebar /> : <ChatSidebar />}
          </div> :
          <Drawer
            anchor="left"
            open={open}
            onClose={() => setOpen(false)}
          >
            {!user?.currentplan || (user?.currentplan?.plankey === 'inquirers_pass_month') ?
              <ChatSidebarInquirerPassSidebar closeFun={() => setOpen(false)} /> :
              <ChatSidebar closeFun={() => setOpen(false)} />
            }
          </Drawer>
        }
        <Box sx={{ marginLeft: { md: "250px" }, width: { md: "calc(100% - 250px)" } }}>
          <main className="flex flex-col h-[100vh]">
            <Box className="flex bg-white" id="chat-layout">
              <IconButton className="flex md:hidden self-start" onClick={() => { setOpen(true) }}>{<icons.MuiMenu />}</IconButton>
              <Box className="grow max-h-[100%]"><Header /></Box>
            </Box>
            <div className="grow">
              <Outlet />
            </div>
          </main>
        </Box>
      </Box>
    </Fragment>
  )
}

export default ChatLayout