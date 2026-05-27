import React, { useState } from 'react';
import './BurgerVisualizer.css';
import { SLICE_CONFIG, BREAD_COLOR } from '../constants';

export default function BurgerVisualizer({ slices, onRemove, onMove }) {
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);

  function getSliceStyle(name) {
    if (name === 'Bread') return { background: BREAD_COLOR };
    return { background: SLICE_CONFIG[name]?.color || '#888' };
  }

  function handleDragStart(e, index) {
    if (index === 0 || index === slices.length - 1) { e.preventDefault(); return; }
    setDragging(index);
    e.dataTransfer.effectAllowed = 'move';
  }

  function handleDragOver(e, index) {
    e.preventDefault();
    if (index === 0 || index === slices.length - 1) return;
    setDragOver(index);
  }

  function handleDrop(e, index) {
    e.preventDefault();
    if (dragging !== null && index !== dragging) onMove(dragging, index);
    setDragging(null);
    setDragOver(null);
  }

  function handleDragEnd() {
    setDragging(null);
    setDragOver(null);
  }

  return (
    <div className="card burger-visualizer">
      <div className="card-title">🍔 Burger Preview</div>
      <div className="burger-stack">
        {slices.map((slice, index) => {
          const isBread = slice === 'Bread';
          const isTop = index === 0;

          return (
            <div
              key={index}
              className={`slice-row ${dragging === index ? 'dragging' : ''} ${dragOver === index ? 'drag-target' : ''}`}
              draggable={!isBread}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
            >
              <div
                className={`slice ${isBread ? (isTop ? 'bread-top' : 'bread-bottom') : 'ingredient'}`}
                style={getSliceStyle(slice)}
              >
                <span className="slice-emoji">
                  {isBread ? '🍞' : SLICE_CONFIG[slice]?.emoji || '🥗'}
                </span>
                <span className="slice-label">
                  {isBread ? (isTop ? 'Bread (top)' : 'Bread (bottom)') : slice}
                </span>
                {!isBread && (
                  <span className="slice-price">₹{SLICE_CONFIG[slice]?.price}</span>
                )}
              </div>
              {!isBread && (
                <>
                  <button className="remove-btn" onClick={() => onRemove(index)} title="Remove">✕</button>
                  <span className="drag-handle" title="Drag to reorder">⠿</span>
                </>
              )}
            </div>
          );
        })}
      </div>
      {slices.length <= 2
        ? <p className="empty-hint">Add ingredients from the controls →</p>
        : <p className="drag-hint">Drag ⠿ to reorder • ✕ to remove</p>
      }
    </div>
  );
}
