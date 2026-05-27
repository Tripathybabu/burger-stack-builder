import React, { useState } from 'react';
import './App.css';
import BurgerVisualizer from './components/BurgerVisualizer';
import SliceControls from './components/SliceControls';
import CartCheckout from './components/CartCheckout';
import OrderSuccess from './components/OrderSuccess';
import { calculatePrice, MAX_SLICES } from './constants';

const INITIAL_SLICES = ['Bread', 'Bread'];

export default function App() {
  const [slices, setSlices] = useState(INITIAL_SLICES);
  const [quantity, setQuantity] = useState(1);
  const [view, setView] = useState('builder'); // 'builder' | 'cart' | 'success'
  const [lastOrder, setLastOrder] = useState(null);

  const innerCount = slices.length - 2;
  const totalPrice = calculatePrice(slices, quantity);
  const overSix = innerCount > 6;

  function addSlice(sliceType) {
    if (innerCount >= MAX_SLICES) return;
    const next = [...slices];
    next.splice(next.length - 1, 0, sliceType);
    setSlices(next);
  }

  function removeSlice(index) {
    if (index === 0 || index === slices.length - 1) return;
    setSlices(slices.filter((_, i) => i !== index));
  }

  function moveSlice(fromIndex, toIndex) {
    if (fromIndex === 0 || fromIndex === slices.length - 1) return;
    if (toIndex === 0 || toIndex === slices.length - 1) return;
    const next = [...slices];
    const [removed] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, removed);
    setSlices(next);
  }

  function handleOrderSuccess(order) {
    setLastOrder(order);
    setView('success');
    setSlices(INITIAL_SLICES);
    setQuantity(1);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <span className="logo">🍔</span>
          <h1>Burger Builder</h1>
          <p className="tagline">Stack it your way</p>
        </div>
        <nav className="nav-tabs">
          <button
            className={view === 'builder' ? 'active' : ''}
            onClick={() => setView('builder')}
          >
            Builder
          </button>
          <button
            className={view === 'cart' ? 'active' : ''}
            onClick={() => setView('cart')}
          >
            Cart {innerCount > 0 ? `(${innerCount})` : ''}
          </button>
        </nav>
      </header>

      <main className="app-main">
        {view === 'builder' && (
          <div className="builder-layout">
            <div className="visualizer-section">
              <BurgerVisualizer slices={slices} onRemove={removeSlice} onMove={moveSlice} />
              {overSix && (
                <div className="chef-tip">
                  👨‍🍳 Chef suggests splitting this burger into two burgers
                </div>
              )}
            </div>
            <div className="controls-section">
              <SliceControls
                slices={slices}
                onAdd={addSlice}
                quantity={quantity}
                onQuantityChange={setQuantity}
                totalPrice={totalPrice}
                innerCount={innerCount}
              />
              <button
                className="btn btn-primary btn-full"
                onClick={() => setView('cart')}
                disabled={innerCount === 0}
              >
                View Cart & Checkout →
              </button>
            </div>
          </div>
        )}

        {view === 'cart' && (
          <CartCheckout
            slices={slices}
            quantity={quantity}
            totalPrice={totalPrice}
            onBack={() => setView('builder')}
            onSuccess={handleOrderSuccess}
          />
        )}

        {view === 'success' && (
          <OrderSuccess order={lastOrder} onNewOrder={() => setView('builder')} />
        )}
      </main>
    </div>
  );
}
