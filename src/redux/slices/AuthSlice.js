import { createSlice } from '@reduxjs/toolkit'

export const AuthSlice = createSlice({
    name: 'counter',
    initialState: {},
    reducers: {
        addAuth: (state, action) => {
            state = action.payload
            return state
        },
        removeAuth: (state, action) => {
            state = action.payload
            return state
        },
    },
})

export const { addAuth, removeAuth } = AuthSlice.actions
export default AuthSlice.reducer
