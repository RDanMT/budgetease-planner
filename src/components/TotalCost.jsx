import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../slices/plantSlice';

const TotalCost = ({ onContinueShopping }) => {
    const categories = useSelector((state) => state.plants);
    const dispatch = useDispatch();

    // 1. Aplanamos la lista de plantas seleccionadas con seguridad
    const cartItems = categories ? categories.flatMap(cat =>
        cat.plants.filter(p => p.isAdded)
    ) : [];

    // 2. Cálculo del número total de plantas (2 puntos)
    const totalPlantsCount = cartItems.reduce((total, item) => total + (item.quantity || 0), 0);

    // 3. Cálculo del coste total (2 puntos)
    const grandTotal = cartItems.reduce((total, item) => total + (item.cost * (item.quantity || 0)), 0);

    return (
        <div className="cart-container-summary" style={{ padding: '20px', color: '#333' }}>
            <h2 style={{ textAlign: 'center' }}>Resumen de tu Cesta</h2>

            <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px' }}>
                <h3>Total Plantas: {totalPlantsCount}</h3>
                <h3>Costo Total: ${grandTotal}</h3>
            </div>

            {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center' }}>
                    <p>Tu carrito está vacío.</p>
                    <button className="continue-btn" onClick={onContinueShopping}>
                        Ir a la tienda
                    </button>
                </div>
            ) : (
                <>
                    <div className="cart-items-list">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item" style={{
                                display: 'flex',
                                alignItems: 'center',
                                borderBottom: '1px solid #ddd',
                                padding: '15px 0'
                            }}>
                                {/* Miniatura, nombre y precio unitario (6 puntos) */}
                                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '10px', marginRight: '20px' }} />

                                <div style={{ flex: 1 }}>
                                    <h4 style={{ margin: '0' }}>{item.name}</h4>
                                    <p style={{ margin: '5px 0' }}>Precio Unitario: ${item.cost}</p>

                                    <div className="quantity-controls" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        {/* Botón de disminución (4 puntos) */}
                                        <button
                                            style={{ padding: '5px 10px', cursor: 'pointer' }}
                                            onClick={() => {
                                                if (item.quantity > 1) {
                                                    dispatch(updateQuantity({ id: item.id, amount: -1 }));
                                                } else {
                                                    dispatch(removeFromCart({ id: item.id }));
                                                }
                                            }}
                                        >
                                            -
                                        </button>

                                        <span style={{ fontWeight: 'bold' }}>{item.quantity}</span>

                                        {/* Botón de incremento (4 puntos) */}
                                        <button
                                            style={{ padding: '5px 10px', cursor: 'pointer' }}
                                            onClick={() => dispatch(updateQuantity({ id: item.id, amount: 1 }))}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p style={{ fontWeight: 'bold', marginTop: '5px' }}>Subtotal: ${item.cost * item.quantity}</p>
                                </div>

                                {/* Botón de eliminación (2 puntos) */}
                                <button
                                    className="delete-btn"
                                    style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '10px', borderRadius: '5px', cursor: 'pointer' }}
                                    onClick={() => dispatch(removeFromCart({ id: item.id }))}
                                >
                                    Eliminar
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-actions" style={{ marginTop: '30px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                        {/* Botón de continuar comprando (2 puntos) */}
                        <button className="continue-btn"
                            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}
                            onClick={onContinueShopping}
                        >
                            Continuar comprando
                        </button>

                        {/* Botón de pago (1 punto) */}
                        <button className="checkout-btn"
                            style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '5px' }}
                            onClick={() => alert('Próximamente: El sistema de pago estará disponible pronto.')}
                        >
                            Pagar Ahora
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default TotalCost;