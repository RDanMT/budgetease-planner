import { createSlice } from "@reduxjs/toolkit";

export const addonSlice = createSlice({
    name: "addons",
    initialState: [
        { name: "Laptop", cost: 2000, quantity: 0 },
        { name: "Mouse", cost: 100, quantity: 0 },
        { name: "Teclado", cost: 150, quantity: 0 },
        { name: "Monitor", cost: 200, quantity: 0 },
    ],
    reducers: {
        incrementAddonQuantity: (state, action) => {
            const item = state[action.payload];
            if (item) item.quantity++;
        },
        decrementAddonQuantity: (state, action) => {
            const item = state[action.payload];
            if (item && item.quantity > 0) item.quantity--;
        },
    },
});

export const { incrementAddonQuantity, decrementAddonQuantity } = addonSlice.actions;
export default addonSlice.reducer;