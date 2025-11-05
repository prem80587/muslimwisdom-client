import { headers, BASEURL, checktoken } from '../../utils/helper'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const DocProjectRequest = createAsyncThunk('DocProjectRequest', async (type) => {
    try {
        const response = await axios.get(`${BASEURL}/user/latest/project?type=${type}`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const DocProjectCreateReq = createAsyncThunk('DocProjectCreateReq', async (data) => {
    try {
        const response = await axios.post(`${BASEURL}/user/project/create`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const DocProjectSlice = createSlice({
    name: 'DocProject',
    initialState: {
        data: {},
        error: null,
        loading: false,
    },
    reducers: {
        AddDocProject: (state, action) => {
            state.data = action.payload
            return state
        },
    },
    extraReducers(builder) {
        builder.addCase(DocProjectRequest.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(DocProjectRequest.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(DocProjectRequest.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
        builder.addCase(DocProjectCreateReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state
        })
        builder.addCase(DocProjectCreateReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state
        })
        builder.addCase(DocProjectCreateReq.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
    }
})

export const { AddDocProject } = DocProjectSlice.actions
export default DocProjectSlice.reducer
