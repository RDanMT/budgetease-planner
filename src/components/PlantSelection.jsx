import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../slices/plantSlice';

const PlantSelection = () => {
    const categories = useSelector((state) => state.plants);
    const dispatch = useDispatch();

    return (
        <div className="plant-container">
            {categories.map((cat, idx) => (
                <div key={idx} className="category-section">
                    <h2 className="category-title">{cat.category}</h2> {/* Agrupación por categorías */}
                    <div className="plant-grid">
                        {cat.plants.map((plant) => (
                            <div key={plant.id} className="plant-card">
                                <img src={plant.image} alt={plant.name} className="plant-img" /> {/* Miniatura */}
                                <h3>{plant.name}</h3> {/* Nombre */}
                                <p>${plant.cost}</p> {/* Precio */}

                                <button
                                    className={`add-btn ${plant.isAdded ? 'disabled' : ''}`}
                                    disabled={plant.isAdded} // El botón se desactiva tras seleccionarlo
                                    onClick={() => dispatch(addToCart({ id: plant.id }))} // La planta se añade a la cesta
                                >
                                    {plant.isAdded ? 'En la Cesta' : 'Añadir a la cesta'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PlantSelection;