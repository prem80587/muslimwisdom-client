import SingleContent from '../components/frontend/SingleContent';
import QuaranResearch from '../pages/frontend/QuaranResearch';
import SingleEpisode from '../pages/frontend/SingleEpisode';
import SingleArticle from '../pages/frontend/SingleArticle';
import AuthorContent from '../pages/frontend/AuthorContent';
import WatchCritique from '../pages/frontend/WatchCritique';
import Subscriptions from '../pages/frontend/Subscriptions';
import SingleSeries from '../pages/frontend/SingleSeries';
import QuranSearch from '../pages/frontend/QuranSearch';
import SingleVideo from '../pages/frontend/SingleVideo';
import TermAndCond from '../pages/frontend/TermAndCond';
import SearchItem from '../pages/frontend/SearchItem';
import ForgotPass from '../pages/frontend/ForgotPass';
import ResetPass from '../pages/frontend/ResetPass';
import AdminLogin from '../pages/admin/AdminLogin';
import Scholars from '../pages/frontend/Scholars';
import WriteFor from '../pages/frontend/WriteFor';
import Article from '../pages/frontend/Article';
import Success from '../pages/frontend/Success';
import Author from '../pages/frontend/Author';
import Signup from '../pages/frontend/Signup';
import Series from '../pages/frontend/Series';
import Login from '../pages/frontend/Login';
import Home from '../pages/frontend/Home';
import Gift from '../pages/frontend/Gift';
import FAQs from '../pages/frontend/FAQs';

const FrontendRoute = [
    { path: '/', name: 'Home', component: <Home /> },
    { path: '/home', name: 'Home', component: <Home /> },
    { path: '/gift', name: 'Gift', component: <Gift /> },
    { path: '/faqs', name: 'FAQs', component: <FAQs /> },
    { path: '/login', name: 'Login', component: <Login /> },
    { path: '/signup', name: 'Signup', component: <Signup /> },
    { path: '/series/:page', name: 'Series', component: <Series /> },
    { path: '/docs-and-films/:page', name: 'Series', component: <Series /> },
    { path: '/reset-password', name: 'Signup', component: <ResetPass /> },
    { path: '/forgot-password', name: 'Signup', component: <ForgotPass /> },
    { path: '/membership', name: 'Subscriptions', component: <Subscriptions /> },

    { path: '/admin/login', name: 'AdminLogin', component: <AdminLogin /> },
    { path: '/videos/:videoslug/', name: 'SingleVideo', component: <SingleVideo /> },
    { path: '/series-item/:slug', name: 'SingleSeries', component: <SingleSeries /> },
    { path: '/episodes/:episodeslug/', name: 'SingleEpisode', component: <SingleEpisode /> },
    { path: '/:categoryslug/:itemslug', name: 'SingleContent', component: <SingleContent /> },
    { path: '/:categoryslug/:itemslug/:seasonslug', name: 'SingleContent', component: <SingleContent /> },


    { path: '/blog', name: 'Article', component: <Article /> },
    { path: '/single-blog/:article', name: 'SingleArticle', component: <SingleArticle /> },
    { path: '/search', name: 'Search', component: <SearchItem /> },
    { path: '/author/:authslug', name: 'Author', component: <Author /> },
    { path: '/our-scholars', name: 'Scholars', component: <Scholars /> },
    { path: '/author-content/:author', name: 'AuthorContent', component: <AuthorContent /> },

    { path: '/write-for-muslimwisdom', name: 'WriteFor', component: <WriteFor /> },
    { path: '/term-and-conditions', name: 'TermAndCond', component: <TermAndCond /> },
    { path: '/watch/critique/:id', name: 'WatchCritique', component: <WatchCritique /> },
    { path: '/quaran/search/:id', name: 'QuranSearch', component: <QuranSearch /> },
    { path: '/payment-success', name: 'Success', component: <Success /> },
    { path: '/search-quran', name: 'QuaranResearch', component: <QuaranResearch /> },
];

export default FrontendRoute;