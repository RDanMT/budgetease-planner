import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';
import CartItem from './CartItem';

const plantsArray = [
    {
        category: "Plantas Purificadoras de Aire",
        plants: [
            {
                name: "Planta Serpiente",
                image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                description: "Produce oxígeno por la noche, mejorando la calidad del aire.",
                cost: "$15"
            },
            {
                name: "Planta Araña",
                image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
                description: "Filtra el formaldehído y el xileno del aire.",
                cost: "$12"
            },
            {
                name: "Lirio de la Paz",
                image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
                description: "Elimina esporas de moho y purifica el aire.",
                cost: "$18"
            },
            {
                name: "Helecho de Boston",
                image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
                description: "Añade humedad al aire y elimina toxinas.",
                cost: "$20"
            },
            {
                name: "Planta de Goma",
                image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
                description: "Fácil de cuidar y efectiva para eliminar toxinas.",
                cost: "$17"
            },
            {
                name: "Aloe Vera",
                image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
                description: "Purifica el aire y tiene propiedades curativas para la piel.",
                cost: "$14"
            }
        ]
    },
    {
        category: "Plantas Aromáticas Fragantes",
        plants: [
            {
                name: "Lavanda",
                image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                description: "Aroma calmante, ideal para aromaterapia.",
                cost: "$20"
            },
            {
                name: "Jazmín",
                image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                description: "Fragancia dulce, promueve la relajación.",
                cost: "$18"
            },
            {
                name: "Romero",
                image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
                description: "Aroma vigorizante, muy usado en cocina.",
                cost: "$15"
            },
            {
                name: "Menta",
                image: "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
                description: "Aroma refrescante, usado en tés y cocina.",
                cost: "$12"
            },
            {
                name: "Melissa",
                image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
                description: "Aroma cítrico, alivia el estrés y ayuda a dormir.",
                cost: "$14"
            },
            {
                name: "Jacinto",
                image: "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
                description: "Hermosa flor con una fragancia dulce y embriagadora.",
                cost: "$22"
            }
        ]
    },
    {
        category: "Plantas Repelentes de Insectos",
        plants: [
            {
                name: "Orégano",
                image: "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
                description: "Contiene compuestos que disuaden a ciertos insectos.",
                cost: "$10"
            },
            {
                name: "Caléndula",
                image: "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg",
                description: "Repelente natural, añade color a tu jardín.",
                cost: "$8"
            },
            {
                name: "Geranios",
                image: "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43015_1280.jpg",
                description: "Con propiedades repelentes y un aroma agradable.",
                cost: "$20"
            },
            {
                name: "Albahaca",
                image: "https://cdn.pixabay.com/photo/2016/07/24/20/48/basil-1539159_1280.jpg",
                description: "Repela moscas y mosquitos, deliciosa en la cocina.",
                cost: "$9"
            },
            {
                name: "Hierba Gatera",
                image: "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg",
                description: "Repela mosquitos y fascina a los gatos.",
                cost: "$13"
            }
        ]
    },
    {
        category: "Plantas Medicinales",
        plants: [
            {
                name: "Aloe Vera Medicinal",
                image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
                description: "Gel relajante para afecciones de la piel.",
                cost: "$14"
            },
            {
                name: "Equinácea",
                image: "https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg",
                description: "Refuerza el sistema inmunológico.",
                cost: "$16"
            },
            {
                name: "Menta Piperita",
                image: "https://cdn.pixabay.com/photo/2017/07/13/19/22/mint-2501700_1280.jpg",
                description: "Alivia problemas digestivos y dolores de cabeza.",
                cost: "$13"
            },
            {
                name: "Manzanilla",
                image: "https://cdn.pixabay.com/photo/2016/08/19/19/48/flowers-1606041_1280.jpg",
                description: "Calma la ansiedad y promueve el descanso.",
                cost: "$15"
            }
        ]
    },
    {
        category: "Plantas de Bajo Mantenimiento",
        plants: [
            {
                name: "Planta ZZ",
                image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                description: "Prospera en luz baja y requiere poco agua.",
                cost: "$25"
            },
            {
                name: "Pothos",
                image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg",
                description: "Tolera el descuido y crece en varias condiciones.",
                cost: "$10"
            },
            {
                name: "Suculentas",
                image: "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
                description: "Tolerantes a sequías con formas únicas.",
                cost: "$18"
            },
            {
                name: "Aglaonema",
                image: "https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg",
                description: "Añade color a espacios interiores con cuidado mínimo.",
                cost: "$22"
            }
        ]
    }
];

const ProductList = () => {
    const dispatch = useDispatch();
    const [showCart, setShowCart] = useState(false);
    // Track plants added to cart to disable button
    const cartItems = useSelector((state) => state.cart.items);

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const handleCartClick = (e) => {
        e.preventDefault();
        setShowCart(true);
    };

    const handleContinueShopping = (e) => {
        if (e) e.preventDefault();
        setShowCart(false);
    };

    const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="product-list-container">
            <header className="navbar">
                <div className="navbar-brand">
                    <span className="logo-icon">🌿</span>
                    <div className="logo-text">
                        <h1>Paradise Nursery</h1>
                        <p>Donde lo verde se encuentra con la serenidad</p>
                    </div>
                </div>
                <div className="navbar-links">
                    <a href="#" className="nav-link" onClick={handleContinueShopping}>Productos</a>
                    <a href="#" className="nav-cart" onClick={handleCartClick}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="cart-icon">
                            <path d="M2.25 2.25a.75.75 0 0 0 0 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 0 0-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 0 0 0-1.5H5.378A2.25 2.25 0 0 1 7.5 15h11.218a.75.75 0 0 0 .674-.421 60.358 60.358 0 0 0 2.96-7.228.75.75 0 0 0-.525-.965A60.864 60.864 0 0 0 5.68 4.509l-.232-.867A1.875 1.875 0 0 0 3.636 2.25H2.25ZM3.75 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0ZM16.5 20.25a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
                        </svg>
                        {totalCartItems > 0 && <span className="cart-badge">{totalCartItems}</span>}
                    </a>
                </div>
            </header>

            {!showCart ? (
                <div className="product-grid-wrapper">
                    {plantsArray.map((category, index) => (
                        <div key={index} className="category-section">
                            <h2 className="category-title">{category.category}</h2>
                            <div className="product-grid">
                                {category.plants.map((plant, plantIndex) => {
                                    const isAdded = cartItems.find(item => item.name === plant.name);
                                    return (
                                        <div key={plantIndex} className="product-card">
                                            <div className="product-image-container">
                                                <img src={plant.image} alt={plant.name} className="product-image" />
                                            </div>
                                            <div className="product-info">
                                                <h3 className="product-name">{plant.name}</h3>
                                                <p className="product-description">{plant.description}</p>
                                                <p className="product-cost">{plant.cost}</p>
                                                <button
                                                    className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
                                                    onClick={() => handleAddToCart(plant)}
                                                    disabled={isAdded}
                                                >
                                                    {isAdded ? "Añadido al Carrito" : "Añadir al Carrito"}
                                                </button>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <CartItem onContinueShopping={handleContinueShopping} />
            )}
        </div>
    );
};

export default ProductList;
