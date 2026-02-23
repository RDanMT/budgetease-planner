import React from 'react';
import './AboutUs.css';

function AboutUs() {
    return (
        <div className="about-us-container">
            <h2 className="about-us-heading">Acerca de nosotros</h2>
            <p className="about-us-description">
                En Paradise Nursery, nuestra misión es conectar a las personas con la naturaleza ofreciendo una selección
                cuidadosamente curada de plantas de interior de alta calidad que embellecen los espacios y mejoran el bienestar.
            </p>
            <p className="about-us-content">
                Desde nuestras humildes raíces como una pequeña tienda local, hemos crecido hasta convertirnos en un referente
                para los amantes de lo verde. Creemos que cada hogar merece un toque de vida, ya sea a través de una
                resistente Lengua de Suegra o una elegante Orquídea. Nuestro equipo de expertos botánicos se asegura de que
                cada planta esté lista para prosperar en su nuevo hogar.
            </p>
            <div className="about-us-motto">
                "Donde lo verde se encuentra con la serenidad."
            </div>
        </div>
    );
}

export default AboutUs;