// 
import { headers, BASEURL, checktoken } from '../../utils/helper';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const HomePageReq = createAsyncThunk('HomePageReq', async (data) => {
    try {
        const response = await axios.get(`${BASEURL}/guest/latest/item`, data, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
    }
})

const HomePageSlice = createSlice({
    name: 'HomePageSlice',
    initialState: {
        data: {},
        error: null,
        loading: false,
    },
    reducers: {},
    extraReducers(builder) {
        builder.addCase(HomePageReq.pending, (state, action) => {
            state.loading = true
            state.data = {}
            return state;
        })
        builder.addCase(HomePageReq.fulfilled, (state, action) => {
            state.loading = false
            state.data = action.payload.data
            return state;
        })
        builder.addCase(HomePageReq.rejected, (state, action) => {
            state.loading = false
            state.data = {}
            state.error = 'Error occured'
        })
    }
})

export default HomePageSlice.reducer