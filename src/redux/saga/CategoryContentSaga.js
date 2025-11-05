import { CategoryContentOnLoading, CategoryContentOnSuccess } from "../slices/CategoryContentSlice";
import { call, put, takeEvery } from "redux-saga/effects"
import { GET_CATEGORY_CONTENT_REQ } from "./sagaConst"
import { BASEURL, headers } from "../../utils/helper";
import axios from "axios";

function* getCategoryContentReq({ payload }) {
    try {
        yield put(CategoryContentOnLoading())
        const response = yield call(axios.get, `${BASEURL}/category/${payload.slug}`,
            { headers: headers() }
        )
        yield put(CategoryContentOnSuccess(response?.data?.data))
    } catch (error) {
        console.log(error);
    }
}

const CategoryContentSaga = function* () {
    yield takeEvery(GET_CATEGORY_CONTENT_REQ, getCategoryContentReq)
}

export default CategoryContentSaga;