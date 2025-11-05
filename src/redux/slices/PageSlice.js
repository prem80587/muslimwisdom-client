import { createSlice } from '@reduxjs/toolkit'

export const PageSlice = createSlice({
  name: 'pages',
  initialState: [],
  reducers: {
    addPages: (state, action) => {
      state = action.payload
      return state
    },
  },
})

export const { addPages } = PageSlice.actions
export default PageSlice.reducer