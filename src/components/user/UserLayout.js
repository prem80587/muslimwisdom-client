import { headers, checktoken } from '../../utils/helper'
import { addAuth } from '../../redux/slices/AuthSlice';
import { Outlet, useNavigate } from "react-router-dom"
import { Fragment, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import Header from "../frontend/Header";
import Footer from "../frontend/Footer";
import { Cookies } from 'react-cookie'
import UserHeader from "./Header";
import axios from 'axios';
import { IsTrialReq } from '../../redux/slices/IsTrialSlice';

const UsreLayout = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cookies = new Cookies();
  const cookie = cookies.get('auth');
  const [user, setUser] = useState({});

  useEffect(() => {
    dispatch(IsTrialReq())

    window.scrollTo(0, 0);
    axios.get(`${process.env.REACT_APP_API_URL}/admin/verification`, {
      headers: headers()
    }).then((res) => {
      if (res.data?.success === true) {
        if (res.data?.data === 'user' && res.data?.data !== 'admin' && cookie !== null && cookie !== undefined) {
          setUser(res.data.user);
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
  return (
    <Fragment>
      <div>
        <Header user={user} />
        <UserHeader user={user} />
        <main>
          <Outlet context={[user]} />
        </main>
        <Footer />
      </div>
    </Fragment>
  )
}

export default UsreLayout;