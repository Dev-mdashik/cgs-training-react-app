import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    products: [],
    singleProduct: {}
}

export const ProductSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        getSingleProduct: (state, action) => {
            state.singleProduct = action.payload;
        }
    }
})

export const {getSingleProduct} = ProductSlice.actions;
export default ProductSlice.reducer;