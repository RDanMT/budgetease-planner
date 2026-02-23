import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity } from '../slices/venueSlice';

const VenueSelection = () => {
    const venues = useSelector((state) => state.venue);
    const dispatch = useDispatch();

    return (
        <div className="section-container">
            <h2>Selección del Lugar</h2>
            <div className="grid-selection">
                {venues.map((venue, index) => (
                    <div key={index} className="item-card">
                        <h3>{venue.name}</h3>
                        <p>Costo: ${venue.cost}</p>
                        <div className="button-group">
                            <button onClick={() => dispatch(decrementQuantity(index))}>-</button>
                            <span>{venue.quantity}</span>
                            <button onClick={() => dispatch(incrementQuantity(index))}>+</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VenueSelection;