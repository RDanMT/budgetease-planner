import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleMealSelection } from '../slices/mealSlice';

const MealSelection = () => {
    const meals = useSelector((state) => state.meals);
    const dispatch = useDispatch();

    return (
        <div className="section-container">
            <h2>Opciones de Comida</h2>
            <div className="grid-selection">
                {meals.map((meal, index) => (
                    <div key={index} className="item-card">
                        <input
                            type="checkbox"
                            checked={meal.selected}
                            onChange={() => dispatch(toggleMealSelection(index))}
                        />
                        <h3>{meal.name}</h3>
                        <p>${meal.cost} por persona</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MealSelection;