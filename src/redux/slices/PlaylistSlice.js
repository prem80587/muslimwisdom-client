import { createSlice } from "@reduxjs/toolkit";

const initialState = {}

const PlaylistSlice = createSlice({
  name: "PlaylistSlice",
  initialState,
  reducers: {
    // Get Playlists reducers
    getPlaylistLoading: (state, { payload }) => {
      return state = {
        loading: true,
        data: null,
        error: null,
      }
    },
    getPlaylistSuccess: (state, { payload }) => {
      console.log(payload);
      return state = {
        loading: false,
        data: payload,
        error: null,
      }
    },
    getPlaylistFailed: (state, { payload }) => {
      return state = {
        loading: false,
        data: null,
        error: payload,
      }
    },

  }
})

export const {
  getPlaylistFailed,
  getPlaylistSuccess,
  getPlaylistLoading,
} = PlaylistSlice.actions;
export default PlaylistSlice.reducers;