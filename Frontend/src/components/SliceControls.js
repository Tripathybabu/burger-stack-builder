import React from 'react';
import './SliceControls.css';
import { SLICE_CONFIG, MAX_SLICES, PLATFORM_FEE } from '../constants';

export default function SliceControls({ slices, onAdd, quantity, onQuantityChange, totalPrice, innerCount }) {
  const atMax = innerCount >= MAX_SLICES;

  return (
    <div className="controls-wrapper">
      <div className="card">
        <div className="card-title">🥗 Add Ingredients</div>
        {atMax && <div className="max-warning">Max {MAX_SLICES} slices reached</div>}
        <div className="slice-grid">
          {Object.entries(SLICE_CONFIG).map(([name, { price, emoji, color }]) => (
            <button
              key={name}
              className="slice-btn"
              style={{ '--accent': color }}
              onClick={() => onAdd(name)}
              disabled={atMax}
            >
              <span className="sb-emoji">{emoji}</span>
              <span className="sb-name">{name}</span>
              <span className="sb-price">₹{price}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card price-card">
        <div className="card-title">🛒 Order Summary</div>
        <div className="quantity-row">
          <span className="qty-label">Quantity</span>
          <div className="qty-control">
            <button className="qty-btn" onClick={() => onQuantityChange(Math.max(1, quantity - 1))}>−</button>
            <span className="qty-value">{quantity}</span>
            <button className="qty-btn" onClick={() => onQuantityChange(quantity + 1)}>+</button>
          </div>
        </div>

        <div className="price-breakdown">
          <div className="price-row">
            <span>Slices ({innerCount} items × {quantity})</span>
            <span>₹{totalPrice - PLATFORM_FEE}</span>
          </div>
          <div className="price-row">
            <span>Platform Fee</span>
            <span>₹{PLATFORM_FEE}</span>
          </div>
          <div className="price-row total">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
