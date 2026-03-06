import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    // Calcular cantidad total de la compra
    const calculateTotalAmount = () => {
        return cart.reduce((total, item) => {
            // Suponemos que el costo tiene el símbolo `$`, así que lo eliminamos para sumarlo.
            const costNumber = parseFloat(item.cost.replace('$', ''));
            return total + (costNumber * item.quantity);
        }, 0);
    };

    const handleContinueShopping = (e) => {
        e.preventDefault();
        onContinueShopping();
    };

    const handleCheckoutShopping = (e) => {
        e.preventDefault();
        alert('Función de pago para ser implementada más adelante.');
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    // Calcula subtotal por un artículo
    const calculateTotalCost = (item) => {
        const costNumber = parseFloat(item.cost.replace('$', ''));
        return (costNumber * item.quantity).toFixed(2);
    };

    return (
        <div className="cart-container">
            <div className="cart-content">
                <h2 className="cart-title">Tu Carrito de Compras</h2>
                <div className="cart-total-summary">
                    Total del Carrito: <span>${calculateTotalAmount().toFixed(2)}</span>
                </div>

                {cart.length === 0 ? (
                    <div className="empty-cart-message">
                        <p>Tu carrito está vacío.</p>
                        <button className="continue-shopping-btn" onClick={(e) => handleContinueShopping(e)}>Explorar Plantas</button>
                    </div>
                ) : (
                    <div className="cart-items-wrapper">
                        {cart.map(item => (
                            <div className="cart-item-card" key={item.name}>
                                <div className="cart-item-image-container">
                                    <img className="cart-item-image" src={item.image} alt={item.name} />
                                </div>

                                <div className="cart-item-details">
                                    <div className="cart-item-header">
                                        <h3 className="cart-item-name">{item.name}</h3>
                                        <div className="cart-item-price">{item.cost}</div>
                                    </div>

                                    <div className="cart-item-actions">
                                        <div className="quantity-controls">
                                            <button className="qty-btn" onClick={() => handleDecrement(item)}>-</button>
                                            <span className="qty-value">{item.quantity}</span>
                                            <button className="qty-btn" onClick={() => handleIncrement(item)}>+</button>
                                        </div>

                                        <div className="cart-item-subtotal">
                                            Subtotal: <span>${calculateTotalCost(item)}</span>
                                        </div>

                                        <button className="remove-btn" onClick={() => handleRemove(item)}>
                                            Eliminar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {cart.length > 0 && (
                    <div className="cart-actions">
                        <button className="continue-shopping-btn outline" onClick={(e) => handleContinueShopping(e)}>
                            Continuar Comprando
                        </button>
                        <button className="checkout-btn" onClick={(e) => handleCheckoutShopping(e)}>
                            Proceder al Pago
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartItem;
