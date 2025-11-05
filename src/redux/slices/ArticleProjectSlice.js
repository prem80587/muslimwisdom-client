import { headers, BASEURL, checktoken } from '../../utils/helper'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const ArticleProjectRequest = createAsyncThunk('ArticleProjectRequest', async (type) => {
    try {
        const response = await axios.get(`${BASEURL}/user/latest/project?type=${type}`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const ArticleProjectCreateReq = createAsyncThunk('ArticleProjectCreateReq', async (data) => {
    try {
        const response = await axios.post(`${BASEURL}/user/project/create`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const SaveArticleHistory = createAsyncThunk('SaveArticleHistory', async (data) => {
    try {
        const response = await axios.post(`${BASEURL}/user/create/chat/history`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const ArticleProjectSlice = createSlice({
    name: 'ArticleProject',
    initialState: {
        data: {},
        error: null,
        loading: false,
    },
    reducers: {
        AddArticleProject: (state, action) => {
            state.data = action.payload
            return state
        },
    },
    extraReducers(builder) {
        builder.addCase(ArticleProjectRequest.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(ArticleProjectRequest.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(ArticleProjectRequest.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
        builder.addCase(ArticleProjectCreateReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(ArticleProjectCreateReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(ArticleProjectCreateReq.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
    }
})

export const { AddArticleProject } = ArticleProjectSlice.actions
export default ArticleProjectSlice.reducer
