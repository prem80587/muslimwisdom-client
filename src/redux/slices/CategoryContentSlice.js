import { createSlice } from '@reduxjs/toolkit'

export const CategoryContentSlice = createSlice({
    name: 'CategoryContentSlice',
    initialState: {
        loading: true,
        data: null,
        error: null
    },
    reducers: {
        // Single-video-content
        CategoryContentOnLoading: (state, { payload }) => {
            return {
                ...state,
                loading: true,
                data: null,
                error: null
            }
        },
        CategoryContentOnSuccess: (state, { payload }) => {
            return {
                ...state,
                loading: false,
                data: payload,
                error: null
            }
        },
        CategoryContentOnFailure: (state, { payload }) => {
            return {
                ...state,
                loading: false,
                data: null,
                error: payload
            }
        },
        // end reducers
    },
})

export const {
    CategoryContentOnLoading,
    CategoryContentOnSuccess,
    CategoryContentOnFailure,
} = CategoryContentSlice.actions

export default CategoryContentSlice.reducer