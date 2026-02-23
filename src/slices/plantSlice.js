import { createSlice } from "@reduxjs/toolkit";

export const plantSlice = createSlice({
    name: "plants",
    initialState: [
        {
            category: "Purificadoras de Aire",
            plants: [
                { id: 1, name: "Lengua de Suegra", image: "https://tinyurl.com/sanse-plant", cost: 15, isAdded: false, quantity: 0 },
                { id: 2, name: "Lirio de Paz", image: "https://tinyurl.com/peace-lily-plant", cost: 22, isAdded: false, quantity: 0 }
            ]
        },
        {
            category: "Bajo Mantenimiento",
            plants: [
                { id: 3, name: "Planta de Jade", image: "https://tinyurl.com/jade-plant-img", cost: 12, isAdded: false, quantity: 0 },
                { id: 4, name: "Pothos Dorado", image: "https://tinyurl.com/pothos-plant", cost: 10, isAdded: false, quantity: 0 }
            ]
        },
        {
            category: "Exóticas",
            plants: [
                { id: 5, name: "Monstera Deliciosa", image: "https://tinyurl.com/monstera-img", cost: 35, isAdded: false, quantity: 0 },
                { id: 6, name: "Orquídea Phalaenopsis", image: "https://tinyurl.com/orchid-img", cost: 40, isAdded: false, quantity: 0 }
            ]
        }
    ],
    reducers: {
        addToCart: (state, action) => {
            state.forEach(cat => cat.plants.forEach(p => {
                if (p.id === action.payload.id) {
                    p.isAdded = true;
                    p.quantity = 1;
                }
            }));
        },
        updateQuantity: (state, action) => {
            const { id, amount } = action.payload;
            state.forEach(cat => cat.plants.forEach(p => {
                if (p.id === id) {
                    p.quantity += amount;
                }
            }));
        },
        removeFromCart: (state, action) => {
            state.forEach(cat => cat.plants.forEach(p => {
                if (p.id === action.payload.id) {
                    p.isAdded = false;
                    p.quantity = 0;
                }
            }));
        }
    }
});

// IMPORTANTE: Exportar TODAS las acciones utilizadas en los componentes
export const { addToCart, updateQuantity, removeFromCart } = plantSlice.actions;
export default plantSlice.reducer;