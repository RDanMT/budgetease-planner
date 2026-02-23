import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
    name: "venue",
    initialState: [
        {
            name: "Sala de Conferencias (Capacidad: 100)",
            cost: 3500,
            quantity: 0,
        },
        {
            name: "Auditorio (Capacidad: 200)",
            cost: 5500,
            quantity: 0,
        },
        {
            name: "Sala de Presentaciones (Capacidad: 50)",
            cost: 700,
            quantity: 0,
        },
    ],
    reducers: {
        incrementQuantity: (state, action) => {
            const { payload: index } = action;
            if (state[index]) {
                state[index].quantity++;
            }
        },
        decrementQuantity: (state, action) => {
            const { payload: index } = action;
            if (state[index] && state[index].quantity > 0) {
                state[index].quantity--;
            }
        },
    },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;