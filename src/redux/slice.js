
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // value: 0
    items: localStorage.getItem('cart') ? JSON.parse( localStorage.getItem('cart')) : []
};

export const addToCart = createSlice({
    name : 'cart',
    initialState,
    reducers: {
        addItem: (state,action) => {
            console.log(action.payload);
            
            state.items.push(action.payload);
            localStorage.setItem('cart',JSON.stringify(state.items));
            
        },
        removeItem: (state,action) => {
            
            const filterData = state.items.filter((item)=>item.id !== action.payload.id);
            state.items = filterData;
            localStorage.setItem('cart',JSON.stringify(state.items));
        },
        clearItem: (state,action)=>{
            state.items = [];
            localStorage.removeItem('cart');
        },
        cartItemAdd:(state,action)=>{
            state.items=action.payload;
            localStorage.setItem('cart',JSON.stringify(state.items));
        }
    }
})

export const {addItem} = addToCart.actions;
export const {removeItem} = addToCart.actions;
export const {clearItem} = addToCart.actions;
export const {cartItemAdd} = addToCart.actions;
export default addToCart.reducer;

