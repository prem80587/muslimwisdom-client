import { call, put, takeEvery } from "redux-saga/effects";
import { GET_AUTHOR_INFO } from "./sagaConst";
import axios from "axios";
import { BASEURL } from "../../utils/helper";
import { onAuthorSuccess, onAuthorloading } from "../slices/AuthorSlice";

function* getAuthorInfoReg({ payload }) {
  try {
    yield put(onAuthorloading())
    const response = yield call(axios.get, `${BASEURL}/author/info/${payload}`)
    yield put(onAuthorSuccess(response.data?.data))
  } catch (error) {
    console.log(error);
  }
}

function* authorSaga() {
  yield takeEvery(GET_AUTHOR_INFO, getAuthorInfoReg)
}

export default authorSaga;