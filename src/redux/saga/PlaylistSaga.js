import { call, takeEvery } from "redux-saga/effects";
import { BASEURL, headers } from "../../utils/helper";
import { toast } from "react-toastify";
import {
  REMOVE_FROM_WATCH_LATER,
  REMOVE_FROM_FAVORITES,
  REMOVE_FROM_PLAYLIST,
  ADD_TO_WATCH_LATER,
  ADD_TO_FAVORITES,
  ADD_TO_PLAYLIST,
} from "./sagaConst";
import axios from "axios";

// Playlist
function* addToPlaylistReq({ payload }) {
  try {
    const res = yield call(axios.post, `${BASEURL}/add/playlist/item`, payload, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success("Video added!")
    }
  } catch (error) {
    if (error?.response?.data?.error !== undefined) {
      toast.error(error?.response?.data?.error)
    }
  }
}

function* removeFromPlaylistReq({ payload }) {
  try {
    const res = yield call(axios.delete, `${BASEURL}/delete/playlist/item/${payload.playlist}/${payload.video}`, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success(res?.data?.msg)
    }
  } catch (error) {
    if (error?.response?.data?.error !== undefined) {
      toast.error(error?.response?.data?.error)
    }
  }
}

// Favorites
function* addToFavoritesReq({ payload }) {
  try {
    const res = yield call(axios.post, `${BASEURL}/add/favorite`, payload, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success("Video added!")
    }
  } catch (error) {
    if (error?.response?.data?.error !== undefined) {
      toast.error(error?.response?.data?.error)
    }
  }
}

function* removeFromFavoritesReq({ payload }) {
  try {
    const res = yield call(axios.delete, `${BASEURL}/delete/favorite/${payload}`, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success(res?.data?.msg)
    }
  } catch (error) {
    if (error?.response?.data?.success === false) {
      toast.error(error?.response?.data?.error)
    }
  }
}

// Watch-Later
function* addToWatchLaterReq({ payload }) {
  try {
    const res = yield call(axios.post, `${BASEURL}/add/watchlater/`, payload, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success("Video added!")
      // toast.success(res?.data?.msg)
    }
  } catch (error) {
    if (error?.response?.data?.success === false) {
      toast.error(error?.response?.data?.error)
    }
  }
}

function* removeFromWatchLaterReq({ payload }) {
  try {
    const res = yield call(axios.delete, `${BASEURL}/delete/watchlater/${payload}`, {
      headers: headers()
    })
    if (res.data?.success) {
      toast.success(res?.data?.msg)
    }
  } catch (error) {
    if (error?.response?.data?.success === false) {
      toast.error(error?.response?.data?.error)
    }
  }
}

function* PlaylistSaga() {
  yield takeEvery(ADD_TO_PLAYLIST, addToPlaylistReq)
  yield takeEvery(ADD_TO_FAVORITES, addToFavoritesReq)
  yield takeEvery(ADD_TO_WATCH_LATER, addToWatchLaterReq)
  yield takeEvery(REMOVE_FROM_PLAYLIST, removeFromPlaylistReq)
  yield takeEvery(REMOVE_FROM_FAVORITES, removeFromFavoritesReq)
  yield takeEvery(REMOVE_FROM_WATCH_LATER, removeFromWatchLaterReq)
}

export default PlaylistSaga;