import { createSlice } from '@reduxjs/toolkit'

export const ProjectSlice = createSlice({
    name: 'counter',
    initialState: {},
    reducers: {
        AddProject: (state, action) => {
            state = action.payload
            return state
        },
        RemoveProject: (state, action) => {
            state = action.payload
            return state
        },
    },
})

export const { AddProject, RemoveProject } = ProjectSlice.actions
export default ProjectSlice.reducer
