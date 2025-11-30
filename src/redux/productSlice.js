import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProduct = createAsyncThunk("products",async() => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    return res.data
})

const initialState = {
    data: [],
    status: undefined,
    error: null
};

const productSlice = createSlice({
    name: "getProduct",
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProduct.fulfilled, (state, action) => {
            state.status = "success",
                state.data = action.payload,
                state.error = null
        })
    }
})


export default productSlice.reducer;