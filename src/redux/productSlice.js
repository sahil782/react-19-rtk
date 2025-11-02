import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const productData = createAsyncThunk('products', async()=>{

    const response = await fetch("https://dummyjson.com/products");
    const responseJson = await response.json();
    console.log(responseJson);
    
    return responseJson.products
})

const initialState = {
    items : [],
    status : undefined,
    error : null
}

const productSlice = createSlice({
    name : 'products',
    initialState,
    extraReducers : (builder) =>{
        builder.addCase(productData.fulfilled,(state,action)=>{
            state.status = 'Succeed';
            state.items = action.payload;
        })
    }
})


export default productSlice.reducer;