import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    singleProduct: {},
    search: ''
}

export const ProductSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        getSingleProduct: (state, action) => {
            state.singleProduct = action.payload;
        },
        searchProducts: (state, action) => {
            state.search = action.payload;
        }
    }
})

export const { getSingleProduct, searchProducts } = ProductSlice.actions;
export default ProductSlice.reducer;