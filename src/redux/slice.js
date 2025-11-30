import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items :localStorage.getItem("items")?JSON.parse(localStorage.getItem("items")): []
};

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state,action) => {
            state.items.push(action.payload);
            localStorage.setItem("items",JSON.stringify(state.items))
        },
        removeItem: (state,action) => {
            const newItems = state.items.filter(item => item.id !== action.payload.id);
            state.items = newItems;
            localStorage.setItem("items", JSON.stringify(newItems));
        },
        clearItem: (state) => {
            state.items = [];
            localStorage.clear("items")
        }
    }
})

export const { addItem ,removeItem,clearItem} = addToCart.actions;
export default addToCart.reducer;