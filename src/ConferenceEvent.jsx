import React, { useState } from "react";
import "./ConferenceEvent.css";
import { useSelector } from "react-redux";
import VenueSelection from "./components/VenueSelection";
import AddonSelection from "./components/AddonSelection";
import MealSelection from "./components/MealSelection";
import TotalCost from "./components/TotalCost";

const ConferenceEvent = () => {
    // 1. Estados de navegación
    const [view, setView] = useState('landing');

    // 2. Lógica de Redux
    const categories = useSelector((state) => state.plants);

    // 3. Calculamos el total de plantas (Sumando las cantidades de cada planta)
    const cartCount = categories ? categories.reduce((total, cat) => {
        return total + cat.plants.reduce((sum, p) => sum + (p.quantity || 0), 0);
    }, 0) : 0;

    return (
        <div className="app-container">
            {/* VISTA 1: LANDING PAGE (Aparece si view es 'landing') */}
            {view === 'landing' && (
                <div className="landing-page">
                    <div className="hero-content">
                        <h1>BudgetEase</h1>
                        <p>
                            En BudgetEase, nos especializamos en simplificar la logística de sus eventos corporativos.
                            Nuestra plataforma le permite planificar conferencias de clase mundial con una gestión
                            de presupuestos transparente, eficiente y en tiempo real.
                        </p>
                        <button className="get-started-btn" onClick={() => setView('selection')}>
                            Comenzar
                        </button>
                    </div>
                </div>
            )}

            {/* VISTA 2: NAVEGACIÓN Y CONTENIDO (Aparece después de dar clic en Comenzar) */}
            {view !== 'landing' && (
                <div className="container">
                    <nav className="navbar">
                        <div className="logo" onClick={() => setView('landing')} style={{ cursor: 'pointer' }}>
                            BudgetEase
                        </div>

                        <div className="nav-links">
                            <button className="nav-btn" onClick={() => setView('selection')}>Selección</button>

                            {/* Icono del carrito con contador dinámico */}
                            <div className="cart-container" onClick={() => setView('summary')} style={{ cursor: 'pointer' }}>
                                <span className="cart-icon">🛒</span>
                                <span className="cart-badge">{cartCount}</span>
                            </div>
                        </div>
                    </nav>

                    {/* Mostramos Selección o el Carrito (TotalCost) */}
                    {view === 'selection' ? (
                        <div className="main-content">
                            <VenueSelection />
                            <AddonSelection />
                            <MealSelection />
                        </div>
                    ) : (
                        <div className="summary-content">
                            {/* Pasamos la función para que el botón de volver funcione */}
                            <TotalCost onContinueShopping={() => setView('selection')} />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ConferenceEvent;