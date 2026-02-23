import React from 'react';
import TotalCost from './TotalCost';

const SummaryModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>X</button>
                <TotalCost />
                <div className="modal-actions">
                    <button onClick={() => window.print()}>Imprimir Cotización</button>
                </div>
            </div>
        </div>
    );
};

export default SummaryModal;