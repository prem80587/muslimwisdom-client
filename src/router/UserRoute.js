import VideoPopup from '../components/frontend/Popup/VideoPopup';
import WatchHistory from '../pages/user/WatchHistory';
import Profile from '../pages/user/profile/Profile';
import Account from '../pages/user/account/Account';
import WatchLater from '../pages/user/WatchLater';
import Favorite from '../pages/user/Favorite';
import Playlist from '../pages/user/Playlist';
import Index from '../pages/user/Index';

const UserRoute = [
  { path: '/user', name: 'Home', component: <Index /> },
  { path: '/user/profile', name: 'User', component: <Profile /> },
  { path: '/user/account', name: 'Account', component: <Account /> },
  { path: '/user/library', name: 'Library', component: <WatchLater /> },
  { path: '/user/playlist/default', name: 'Library', component: <WatchLater /> },
  { path: '/user/playlists/favorite', name: 'Favorite', component: <Favorite /> },
  { path: '/user/video/player/:type/:id', name: 'VideoPopup', component: <VideoPopup /> },
  { path: '/user/playlists/watch-history', name: 'History', component: <WatchHistory /> },
  { path: '/user/playlists/item/:slug', name: 'Playlist', component: <Playlist /> },
];

export default UserRoute;