import { call, put, takeEvery } from "redux-saga/effects"
import { GET_SINGLE_VIDEO_REQ } from "./sagaConst"
import axios from "axios";
import { BASEURL, headers } from "../../utils/helper";
import { singleVideoOnLoading, singleVideoOnSuccess } from "../slices/VideoSlice";

function* getSingleVideoReq({ payload }) {
  try {
    yield put(singleVideoOnLoading())
    const response = yield call(axios.get, `${BASEURL}/admin/item/file/${payload.type}/${payload.id}`,
      { headers: headers() }
    )
    yield put(singleVideoOnSuccess(response?.data?.data))
  } catch (error) {
    console.log(error);
  }
}

const watchVideoSaga = function* () {
  yield takeEvery(GET_SINGLE_VIDEO_REQ, getSingleVideoReq)
}

export default watchVideoSaga;