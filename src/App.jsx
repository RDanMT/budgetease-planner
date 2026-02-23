import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList'; // Asegúrate de que el nombre coincida con tu archivo

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleStartClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page background-image">
          <div className="content">
            <div className="landing_content">
              <h1>Bienvenido a Paradise Nursery</h1>
              <div className="divider"></div>
              <p>Donde lo verde se encuentra con la serenidad</p>
              <button className="get-started-button" onClick={handleStartClick}>
                Comenzar
              </button>
            </div>
            <div className="aboutus_container">
              {/* Aquí puedes insertar tu componente AboutUs si lo tienes */}
            </div>
          </div>
        </div>
      ) : (
        <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>
          <ProductList />
        </div>
      )}
    </div>
  );
}

export default App;