import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: {},
    token: ''
}

const AuthSlice = createSlice({
    name : 'Auth',
    initialState,
    reducers : {
        getUser : (state, action) => {
            state.user = action.payload
        }
    }
});

export const {getUser} = AuthSlice.actions;
export default AuthSlice.reducer