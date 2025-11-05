import { createSlice } from "@reduxjs/toolkit";

const initialState = {}

const AuthorSlice = createSlice({
  name: "AuthorSlice",
  initialState,
  reducers: {
    onAuthorloading: (state, { payload }) => {
      return state = {
        singleAuthor: {
          loading: true,
          data: null,
          error: null
        }
      }
    },
    onAuthorSuccess: (state, { payload }) => {
      return state = {
        singleAuthor: {
          loading: false,
          data: payload,
          error: null
        }
      }
    },
    onAuthorFailed: (state, { payload }) => {
      return state = {
        singleAuthor: {
          loading: false,
          data: null,
          error: payload
        }
      }
    },

  }
})

export const { onAuthorloading, onAuthorSuccess, onAuthorFailed } = AuthorSlice.actions;
export default AuthorSlice.reducer;