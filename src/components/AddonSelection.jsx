import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementAddonQuantity, decrementAddonQuantity } from '../slices/addonSlice';

const AddonSelection = () => {
    const addons = useSelector((state) => state.addons);
    const dispatch = useDispatch();

    return (
        <div className="section-container">
            <h2>Complementos Adicionales</h2>
            <div className="grid-selection">
                {addons.map((addon, index) => (
                    <div key={index} className="item-card">
                        <h3>{addon.name}</h3>
                        <p>Precio: ${addon.cost}</p>
                        <div className="button-group">
                            <button onClick={() => dispatch(decrementAddonQuantity(index))}>-</button>
                            <span>{addon.quantity}</span>
                            <button onClick={() => dispatch(incrementAddonQuantity(index))}>+</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AddonSelection;