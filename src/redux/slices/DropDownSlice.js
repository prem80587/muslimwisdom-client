import { createSlice } from '@reduxjs/toolkit'

export const DropDownSlice = createSlice({
    name: 'dropdown',
    initialState: [],
    reducers: {
        addDropdown: (state, action) => {
            state = action.payload
            return state
        },
    },
})

export const { addDropdown } = DropDownSlice.actions
export default DropDownSlice.reducer