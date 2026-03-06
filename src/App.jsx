import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleStartClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing_content">
            <h1>Paradise Nursery</h1>
            <div className="divider"></div>
            <p>Donde lo verde se encuentra con la serenidad</p>
            <button className="get-started-button" onClick={handleStartClick}>
              Comenzar
            </button>
          </div>
        </div>
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;