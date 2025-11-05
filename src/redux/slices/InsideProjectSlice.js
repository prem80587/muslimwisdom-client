import { headers, BASEURL, checktoken } from '../../utils/helper'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const InsideProjectRequest = createAsyncThunk('InsideProjectRequest', async (type) => {
    try {
        const response = await axios.get(`${BASEURL}/user/latest/project?type=${type}`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const InsideProjectCreateReq = createAsyncThunk('InsideProjectCreateReq', async (data) => {
    try {
        const response = await axios.post(`${BASEURL}/user/project/create`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const ChatPromptRequest = createAsyncThunk('ChatPromptRequest', async ({ id, type }) => {
    try {
        const response = await axios.get(`${BASEURL}/user/project/${id}/${type}/prompts`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const InsideProjectSlice = createSlice({
    name: 'InsideProject',
    initialState: {
        data: {},
        chats: [],
        error: null,
        loading: false,
    },
    reducers: {
        AddInsideProject: (state, action) => {
            state.data = action.payload
            return state
        },
    },
    extraReducers(builder) {
        builder.addCase(InsideProjectRequest.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(InsideProjectRequest.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(InsideProjectRequest.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
        builder.addCase(InsideProjectCreateReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(InsideProjectCreateReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(InsideProjectCreateReq.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })

        builder.addCase(ChatPromptRequest.pending, (state, action) => {
            state.loading = true
            state.chats = []
            return state
        })
        builder.addCase(ChatPromptRequest.fulfilled, (state, action) => {
            state.loading = false
            state.chats = action.payload.data
            return state
        })
        builder.addCase(ChatPromptRequest.rejected, (state, action) => {
            state.loading = false
            state.chats = []
            state.error = 'Error occured'
        })
    }
})

export const { AddInsideProject } = InsideProjectSlice.actions
export default InsideProjectSlice.reducer
