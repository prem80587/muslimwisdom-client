import UpgradeAlertModal from './components/common/UpgradeAlertModal';
import { Route, Routes, useNavigate } from "react-router-dom";
import { BASEURL, headers, checktoken } from "./utils/helper";
import { addDropdown } from "./redux/slices/DropDownSlice";
import AdminLayout from "./components/admin/AdminLayout";
import { AddProject } from './redux/slices/ProjectSlice';
import UsreLayout from "./components/user/UserLayout";
import ChatLayout from './components/chat/ChatLayout';
import ProtectedRoute from './utils/ProtectedRoute';
import Content from "./components/frontend/Content";
import { addPages } from "./redux/slices/PageSlice";
import FrontendRoute from './router/FrontendRoute';
import { addAuth } from './redux/slices/AuthSlice';
import Layout from './components/frontend/Layout';
import NotFound from "./pages/frontend/NotFound";
import Loader from "./components/common/Loader";
import { TourProvider } from '@reactour/tour';
import AdminRoute from './router/AdminRoute';
import { useEffect, useState } from "react";
import UserRoute from "./router/UserRoute";
import ChatRoute from "./router/ChatRoute";
import { useSelector } from "react-redux";
import { useDispatch } from 'react-redux';
import { Cookies } from 'react-cookie';
import axios from 'axios';


function App() {
  let timer;
  const radius = 10;
  const cookies = new Cookies()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [pages, setPages] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const { _id } = useSelector((state) => state.AuthSlice)
  const events = ["load", "mousemove", "mousedown", "click", "scroll", "keypress"];
  const steps = [
    {
      selector: '.first-step',
      content: 'Research is your friendly and powerful tool to assist you with Everyday updates of website.',
    },
    {
      selector: '.second-step',
      content: 'The articles list offers you sophisticated and weekly-updated articles for all use cases.',
    },
    {
      selector: '.third-step',
      content: 'WisdomChat is your friendly and powerful chat tool ready to assist you with everyday tasks.',
    },
    {
      selector: '.fourth-step',
      content: 'The Doc Reader feature gives your content a personal touch and matches your unique style effortlessly.',
    },
    {
      selector: '.fifth-step',
      content: 'Learning Path will come soon.',
    },
    {
      selector: '.sixth-step',
      content: 'Features scholars is a place where you can find our best content.',
    },
    {
      selector: '.seventh-step',
      content: 'Featured Contents helps you read all types of content with its handy selection of templates.',
    },
  ];

  const logOut = () => {
    axios.post(`${BASEURL}/logout`, { id: _id }, {
      headers: headers(),
    }).then((res) => {
      if (res.data?.success === true) {
        cookies.remove("auth", { path: "/" });
        localStorage.clear();
        navigate(res.data.redirect);
        dispatch(addAuth({}));
        dispatch(AddProject({}))
      }
    }).catch((err) => {
      checktoken(err);
    });
  };

  const handleLogoutTimer = () => {
    timer = setTimeout(() => {
      resetTimer();
      Object.values(events).forEach((item) => {
        window.removeEventListener(item, resetTimer);
      });
      logOut();
    }, 1000 * 60 * 60);
  };

  const resetTimer = () => {
    if (timer) clearTimeout(timer);
  };

  const clearCacheData = async () => {
    const allCaches = await caches.keys()
    console.log('cache', allCaches)
    allCaches?.length > 0 && allCaches.forEach((name) => {
      console.log(name)
      caches.delete(name);
    });
  };

  useEffect(() => {
    clearCacheData()
    window.scrollTo(0, 0);
    Object.values(events).forEach((item) => {
      window.addEventListener(item, () => {
        resetTimer();
        handleLogoutTimer();
      });
    });
    axios(`${BASEURL}/categories/list`).then((res) => {
      setPages(res.data.routecats)
      dispatch(addPages(res.data.routecats))
      dispatch(addDropdown(res.data.data))
    }).catch((err) => {
      console.log(err)
    }).finally(() => {
      setIsLoading(true)
    })

    //eslint-disable-next-line
  }, [])

  return (
    isLoading ?
      // <SimpleBar style={{ maxHeight: '100vh' }}>
      <div className="App">
        <UpgradeAlertModal />
        <TourProvider steps={steps}
          startAt={0}
          currentStep={currentStep}
          badgeContent={({ totalSteps, currentStep }) => currentStep + 1 + "/" + totalSteps}
          setCurrentStep={() => {
            if (currentStep === steps.length - 1) {
              setCurrentStep(0)
            } else {
              setCurrentStep(currentStep + 1)
            }
          }}
          beforeClose={() => setCurrentStep(0)}
          onClickClose={({ setIsOpen }) => { setIsOpen(false) }}
          onClickMask={({ setIsOpen }) => { setIsOpen(false) }}
          styles={{
            popover: (base) => ({
              ...base,
              '--reactour-accent': '#2d6a4f',
              borderRadius: radius,
              left: 30
            }),
            maskArea: (base) => ({ ...base, rx: radius }),
            maskWrapper: (base) => ({ ...base, color: '#2d6a4f' }),
            badge: (base) => ({ ...base, left: 'auto', right: '-0.8125em' }),
            controls: (base) => ({ ...base, marginTop: 100 }),
            close: (base) => ({ ...base, right: 'auto', left: 8, top: 8, content: 'skip' }),
          }}>
          <Routes>
            <Route path="/" element={<Layout />}>
              {FrontendRoute &&
                FrontendRoute.map((item, index) => (
                  <Route key={index} path={item.path} element={item.component} />
                ))
              }
              {pages &&
                pages.map((item, index) => (
                  <Route key={index} path={`/${item.slug}`} element={<Content />} />
                ))
              }
            </Route>
            <Route path="/admin" element={<AdminLayout />}>
              {AdminRoute &&
                AdminRoute.map((item, index) => (
                  <Route key={index} path={item.path} element={<ProtectedRoute>{item.component}</ProtectedRoute>} />
                ))
              }
            </Route>
            <Route path="/user" element={<UsreLayout />}>
              {UserRoute &&
                UserRoute.map((item, index) => (
                  <Route key={index} path={item.path} element={<ProtectedRoute>{item.component}</ProtectedRoute>} />
                ))
              }
            </Route>
            <Route path="/user/chat" element={<ChatLayout />}>
              {ChatRoute &&
                ChatRoute.map((item, index) => (
                  <Route key={index} path={item.path} element={<ProtectedRoute>{item.component}</ProtectedRoute>} />
                ))
              }
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TourProvider>
      </div>
      :
      <Loader />
  );
}

export default App;
