import { persistReducer, persistStore } from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import createSagaMiddleware from 'redux-saga'
import rootReducer from './rootReducer';
import rootSaga from './rootSaga';

const persistConfig = {
	key: 'root',
	blacklist: ['AuthorSlice'],
	storage,
}

const persistedReducer = persistReducer(persistConfig, rootReducer)
const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
	reducer: persistedReducer,
	middleware: (middleware) => middleware({
		immutableCheck: false,
		serializableCheck: false,
	}).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

export const persistor = persistStore(store);
export default store;