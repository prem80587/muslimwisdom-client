import CategoryContentSaga from '../saga/CategoryContentSaga';
import watchHomeVideoSaga from '../saga/HomeVideoSaga';
import watchScrapeSaga from '../saga/scrapFileSaga';
import PlaylistSaga from '../saga/PlaylistSaga';
import watchVideoSaga from '../saga/videoSaga';
import authorSaga from '../saga/authorSaga';
import { all } from 'redux-saga/effects'

const rootSaga = function* () {
  yield all([
    authorSaga(),
    PlaylistSaga(),
    watchVideoSaga(),
    watchScrapeSaga(),
    watchHomeVideoSaga(),
    CategoryContentSaga(),
  ])
}

export default rootSaga;