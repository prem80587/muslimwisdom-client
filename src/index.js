import { PersistGate } from 'redux-persist/es/integration/react';
import { GoogleOAuthProvider } from '@react-oauth/google';
import store, { persistor } from './redux/store/store';
import { BrowserRouter } from "react-router-dom";
import reportWebVitals from './reportWebVitals';
import 'simplebar-react/dist/simplebar.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './assets/css/tailwind.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-h5-audio-player/lib/styles.css';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import './assets/css/index.css';
import './assets/css/admin.css';
import './assets/css/media.css';
import App from './App';
import { StyledEngineProvider } from '@mui/material';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
    <BrowserRouter>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <StyledEngineProvider injectFirst>
            <App />
          </StyledEngineProvider>
        </PersistGate>
      </Provider>
    </BrowserRouter>
  </GoogleOAuthProvider>
);

reportWebVitals();
