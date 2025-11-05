import { createSlice } from '@reduxjs/toolkit'

const initialState = {}

export const VideoSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    // Single-video-content
    singleVideoOnLoading: (state, { payload }) => {
      return {
        ...state,
        singleVideo: {
          loading: true,
          data: null,
          error: null
        }
      }
    },
    singleVideoOnSuccess: (state, { payload }) => {
      return {
        ...state,
        singleVideo: {
          loading: false,
          data: payload,
          error: null
        }
      }
    },
    singleVideoOnFailure: (state, { payload }) => {
      return {
        ...state,
        singleVideo: {
          loading: false,
          data: null,
          error: payload
        }
      }
    },


    // end reducers
  },
})

export const {
  singleVideoOnLoading,
  singleVideoOnSuccess,
  singleVideoOnFailure,
} = VideoSlice.actions

export default VideoSlice.reducer