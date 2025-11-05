import { headers, BASEURL, checktoken } from '../../utils/helper'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const OutsideProjectRequest = createAsyncThunk('OutsideProjectRequest', async (type) => {
    try {
        const response = await axios.get(`${BASEURL}/user/latest/project?type=${type}`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const OutsideProjectCreateReq = createAsyncThunk('OutsideProjectCreateReq', async (data) => {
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

export const OutsideProjectSlice = createSlice({
    name: 'OutsideProject',
    initialState: {
        data: {},
        chats: [],
        error: null,
        loading: false,
    },
    reducers: {
        AddOutsideProject: (state, action) => {
            state.data = action.payload
            return state
        },
    },
    extraReducers(builder) {
        builder.addCase(OutsideProjectRequest.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(OutsideProjectRequest.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(OutsideProjectRequest.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
        builder.addCase(OutsideProjectCreateReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(OutsideProjectCreateReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(OutsideProjectCreateReq.rejected, (state, action) => {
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

export const { AddOutsideProject } = OutsideProjectSlice.actions
export default OutsideProjectSlice.reducer
