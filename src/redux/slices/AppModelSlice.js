import { createSlice } from '@reduxjs/toolkit'

export const AppModelSlice = createSlice({
    name: 'AppModel',
    initialState: {
        modal: true
    },
    reducers: {
        ShowAppModal: (state, action) => {
            state.modal = action.payload
            return state
        },
        HideAppModal: (state, action) => {
            state.modal = action.payload
            return state
        }
    }
})

export const { ShowAppModal, HideAppModal } = AppModelSlice.actions
export default AppModelSlice.reducer