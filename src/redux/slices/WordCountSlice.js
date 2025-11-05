import { headers, BASEURL, checktoken } from '../../utils/helper';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';

export const WordCountRequest = createAsyncThunk('WordCountRequest', async () => {
    try {
        const response = await axios.get(`${BASEURL}/admin/counter`, { headers: headers() })
        return response.data
    } catch (error) {
        checktoken(error)
        return error;
    }
})

export const WordCountSlice = createSlice({
    name: 'wordcounter',
    initialState: 0,
    reducers: {
        addWord: (state, action) => {
            state = action.payload
            return state
        },
        removeWord: (state, action) => {
            state = action.payload
            return state
        },
    },
    extraReducers(builder) {
        builder.addCase(WordCountRequest.fulfilled, (state, action) => {
            state = action.payload.data
            return state
        })
    }

})

export const { addWord, removeWord } = WordCountSlice.actions
export default WordCountSlice.reducer
