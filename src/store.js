import { configureStore } from "@reduxjs/toolkit";
import venueReducer from "./slices/venueSlice";
import addonReducer from "./slices/addonSlice";
import mealReducer from "./slices/mealSlice";
import plantReducer from './slices/plantSlice';

export default configureStore({
    reducer: {
        venue: venueReducer,
        addons: addonReducer,
        meals: mealReducer,
        plants: plantReducer,
    },
});
