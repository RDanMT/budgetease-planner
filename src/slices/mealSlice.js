import { createSlice } from "@reduxjs/toolkit";

export const mealSlice = createSlice({
    name: "meals",
    initialState: [
        { name: "Desayuno Ejecutivo", cost: 25, selected: false },
        { name: "Almuerzo Buffet", cost: 45, selected: false },
        { name: "Cena de Gala", cost: 70, selected: false },
        { name: "Coffee Break Continuo", cost: 15, selected: false },
    ],
    reducers: {
        toggleMealSelection: (state, action) => {
            state[action.payload].selected = !state[action.payload].selected;
        },
    },
});

export const { toggleMealSelection } = mealSlice.actions;
export default mealSlice.reducer;