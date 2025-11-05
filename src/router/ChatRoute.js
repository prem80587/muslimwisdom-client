import ScrapeReader from '../pages/user/chat/scraping/ScrapeReader';
import FeaturedScholars from '../pages/user/chat/FeaturedScholars';
import LearningPath from '../pages/user/chat/LearningPath';
import OutsideChat from '../pages/user/chat/OutsideChat';
import Scrape from '../pages/user/chat/scraping/Scrape';
import Reader from '../pages/user/chat/scraping/Reader';
import InsideChat from '../pages/user/chat/InsideChat';
import GptArticle from '../pages/user/chat/GptArticle';
import Projects from '../pages/user/chat/Projects';
import History from '../pages/user/chat/History';
import Prompt from '../pages/user/chat/Prompt';


const ChatRoute = [
  { path: '/user/chat/prompt/:id', name: 'Prompt', component: <Prompt /> },
  { path: '/user/chat/scrap-list', name: 'Scrape', component: <Scrape /> },
  { path: '/user/chat/scrap-reader', name: 'Reader', component: <Reader /> },
  { path: '/user/chat/projects', name: 'Projects', component: <Projects /> },
  { path: '/user/chat/inside', name: 'InsideChat', component: <InsideChat /> },
  { path: '/user/chat/articles', name: 'GptArticle', component: <GptArticle /> },
  { path: '/user/chat/outside', name: 'OutsideChat', component: <OutsideChat /> },
  { path: '/user/chat/history/:id/:type', name: 'History', component: <History /> },
  { path: '/user/chat/featured', name: 'Featured', component: <FeaturedScholars /> },
  { path: '/user/chat/scrapping', name: 'ScrapeReader', component: <ScrapeReader /> },
  { path: '/user/chat/learning-path', name: 'LearningPath', component: <LearningPath /> },
];

export default ChatRoute;