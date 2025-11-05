import { headers, BASEURL, checktoken } from '../../utils/helper';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const SaveScrapReq = createAsyncThunk('SaveScrapReq', async (data) => {
    try {
        const response = await axios.post(`${BASEURL}/user/save/scrap/chat`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

const SaveScrapSlice = createSlice({
    name: 'SaveScrapReq',
    initialState: {
        data: {},
        error: null,
        loading: false,
    },
    reducers: {},
    extraReducers(builder) {
        builder.addCase(SaveScrapReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
        })
        builder.addCase(SaveScrapReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload
        })
        builder.addCase(SaveScrapReq.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
    }
})

export default SaveScrapSlice.reducer