import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { headers, checktoken } from '../../utils/helper'
import { Fragment, useEffect } from 'react';
import ScrollTop from "../common/ScrollTop";
import { Cookies } from 'react-cookie'
import { Box } from "@mui/material";
import Footer from "./Footer";
import Header from "./Header";
import axios from 'axios';

const Layout = () => {
    const navigate = useNavigate()
    const cookies = new Cookies()
    const { pathname } = useLocation()
    const isLogin = Boolean(cookies.get('auth'));

    useEffect(() => {
        if (isLogin) {
            axios.get(`${process.env.REACT_APP_API_URL}/admin/islogin`, {
                headers: headers()
            }).then((res) => {
                if (res.data?.success === true) {
                    return true;
                }
            }).catch((err) => {
                checktoken(err);
            })
        }

        // eslint-disable-next-line
    }, [navigate])

    return (
        <Fragment>
            <Box className="grid min-h-[100vh]" sx={{ gridTemplateRows: "auto 1fr auto" }}>
                {pathname !== "/admin/login" &&
                    <Fragment>
                        <ScrollTop />
                        <Header />
                    </Fragment>
                }
                <main>
                    <Outlet />
                </main>
                {pathname !== "/admin/login" &&
                    <Footer />
                }
            </Box>
        </Fragment>
    )
}

export default Layout;