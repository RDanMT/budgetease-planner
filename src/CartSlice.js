import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
    name: 'cart',
    initialState: {
        items: [], // Matriz de artículos en el carrito
    },
    reducers: {
        // Agrega una planta al carrito o incrementa si ya existe
        addItem: (state, action) => {
            const { name, image, cost } = action.payload;
            const existingItem = state.items.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                state.items.push({ name, image, cost, quantity: 1 });
            }
        },

        // Elimina un artículo del carrito basándose en su nombre
        removeItem: (state, action) => {
            state.items = state.items.filter(item => item.name !== action.payload);
        },

        // Actualiza la cantidad de un artículo específico
        updateQuantity: (state, action) => {
            const { name, quantity } = action.payload;
            const itemToUpdate = state.items.find(item => item.name === name);
            if (itemToUpdate) {
                itemToUpdate.quantity = quantity;
            }
        },
    },
});

// Exportación de las acciones para ser usadas en los componentes
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Exportación del reductor para el store
export default CartSlice.reducer;