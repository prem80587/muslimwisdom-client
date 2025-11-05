import AddEpisodeAssets from "../pages/admin/episods/AddEpisodeAssets";
import Transaction from "../pages/admin/transactions/Transaction";
import EditCategory from "../pages/admin/categories/EditCategory";
import AddVideoAssets from "../pages/admin/videos/AddVideoAssets";
import VideoPopup from '../components/frontend/Popup/VideoPopup';
import AddCategory from "../pages/admin/categories/AddCategory";
import SubCategory from "../pages/admin/categories/SubCategory";
import AddHomeVideo from "../pages/admin/content/AddHomeVideo";
import Categories from "../pages/admin/categories/Categories";
import EditArticle from "../pages/admin/articles/EditArticle";
import EditEpisode from "../pages/admin/episods/EditEpisode";
import AddArticle from "../pages/admin/articles/AddArticle";
import EditAuthor from "../pages/admin/authors/EditAuthor";
import EditSeries from "../pages/admin/series/EditSeries";
import EditSeason from "../pages/admin/seasons/EditSeason";
import EditPrompt from "../pages/admin/prompt/EditPrompt";
import AddEpisod from "../pages/admin/episods/AddEpisod";
import AddSeason from "../pages/admin/seasons/AddSeason";
import AddAuthor from "../pages/admin/authors/AddAuthor";
import VideoList from "../pages/admin/content/HomeVideo";
import AddSeries from "../pages/admin/series/AddSeries";
import EditVideo from "../pages/admin/videos/EditVideo";
import Articles from "../pages/admin/articles/Articles";
import EditAdmin from "../pages/admin/admins/EditAdmin";
import AddPrompt from "../pages/admin/prompt/AddPrompt";
import AddAdmin from "../pages/admin/admins/AddAdmin";
import AddVideo from "../pages/admin/videos/AddVideo";
import Episods from "../pages/admin/episods/Episods";
import Season from "../pages/admin/seasons/Season";
import Author from "../pages/admin/authors/Author";
import Prompt from "../pages/admin/prompt/Prompt";
import Series from "../pages/admin/series/Series";
import Dashboard from "../pages/admin/Dashboard";
import Video from "../pages/admin/videos/Video";
import Admin from "../pages/admin/admins/Admin";
import User from "../pages/admin/users/User";
import Profile from "../pages/admin/Profile";

const AdminRoute = [
    { path: '/admin/user/list', name: 'User', component: <User /> },
    { path: '/admin', name: 'Dashboard', component: <Dashboard /> },
    { path: '/admin/profile', name: 'Profile', component: <Profile /> },
    { path: '/admin/user/list/:page', name: 'User', component: <User /> },
    //category urls
    { path: '/admin/categories', name: 'Categories', component: <Categories /> },
    { path: '/admin/categories/:page', name: 'Categories', component: <Categories /> },
    { path: '/admin/category/create', name: 'AddCategory', component: <AddCategory /> },
    { path: '/admin/category/edit/:catid', name: 'EditC', component: <EditCategory /> },
    { path: '/admin/subcategory/:catid', name: 'EditC', component: <SubCategory /> },
    //series urls
    { path: '/admin/series', name: 'Series', component: <Series /> },
    { path: '/admin/series/:page', name: 'Series', component: <Series /> },
    { path: '/admin/series/edit/:id', name: 'ESeries', component: <EditSeries /> },
    //seasons urls
    { path: '/admin/series/:id/seasons', name: 'Season', component: <Season /> },
    { path: '/admin/seasons/create', name: 'ASeason', component: <AddSeason /> },
    { path: '/admin/series/create', name: 'ASeries', component: <AddSeries /> },
    { path: '/admin/episods/create', name: 'AEpisod', component: <AddEpisod /> },
    { path: '/admin/seasons/edit/:id', name: 'ESeason', component: <EditSeason /> },
    { path: '/admin/seasons/:id/add/asset', name: 'AS', component: <AddEpisodeAssets /> },
    //episode urls
    { path: '/admin/seasons/:id/episods', name: 'Episods', component: <Episods /> },
    { path: '/admin/episods/edit/:id', name: 'EEpisode', component: <EditEpisode /> },
    //videos urls
    { path: '/admin/videos', name: 'Video', component: <Video /> },
    { path: '/admin/videos/:page', name: 'Video', component: <Video /> },
    { path: '/admin/videos/create', name: 'AddVideo', component: <AddVideo /> },
    { path: '/admin/videos/edit/:id', name: 'EditVideo', component: <EditVideo /> },
    { path: '/admin/videos/assets/add/:id', name: 'Assets', component: <AddVideoAssets /> },
    //artiles urls
    { path: '/admin/articles', name: 'Articles', component: <Articles /> },
    { path: '/admin/articles/:page', name: 'Articles', component: <Articles /> },
    { path: '/admin/articles/create', name: 'AddArticle', component: <AddArticle /> },
    { path: '/admin/articles/edit/:id', name: 'EditArticle', component: <EditArticle /> },
    //transactions urls
    { path: '/admin/transactions', name: 'Transaction', component: <Transaction /> },
    //admin urls
    { path: '/admin/list', name: 'Admin', component: <Admin /> },
    { path: '/admin/create', name: 'AddAdmin', component: <AddAdmin /> },
    { path: '/admin/list/edit/:id', name: 'EditAdmin', component: <EditAdmin /> },
    //author urls
    { path: '/admin/authors', name: 'Author', component: <Author /> },
    { path: '/admin/authors/:page', name: 'Author', component: <Author /> },
    { path: '/admin/authors/create', name: 'AddAuthor', component: <AddAuthor /> },
    { path: '/admin/authors/edit/:id', name: 'EditAuthor', component: <EditAuthor /> },
    { path: '/admin/video/player/:type/:id', name: 'VideoPopup', component: <VideoPopup /> },
    //prompt urls
    { path: '/admin/prompts', name: 'Prompt', component: <Prompt /> },
    { path: '/admin/add/prompt', name: 'AddPrompt', component: <AddPrompt /> },
    { path: '/admin/prompt/edit/:id', name: 'EditPrompt', component: <EditPrompt /> },
    //home page videos
    { path: '/admin/create/homevideos', name: 'HomeVideo', component: <AddHomeVideo /> },
    { path: '/admin/homevideos', name: 'Home', component: <VideoList /> },
];

export default AdminRoute;