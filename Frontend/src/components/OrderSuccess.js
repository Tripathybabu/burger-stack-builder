import React from 'react';
import './OrderSuccess.css';

export default function OrderSuccess({ order, onNewOrder }) {
  return (
    <div className="success-page">
      <div className="card success-card">
        <div className="success-icon">🎉</div>
        <h2>Order Placed!</h2>
        <p className="success-sub">Your burger is being prepared with love</p>

        {order && (
          <div className="order-details">
            <div className="od-row">
              <span>Order ID</span>
              <span className="od-val mono">{order._id?.slice(-8).toUpperCase()}</span>
            </div>
            <div className="od-row">
              <span>Name</span>
              <span className="od-val">{order.customerName}</span>
            </div>
            <div className="od-row">
              <span>Mobile</span>
              <span className="od-val">{order.mobile}</span>
            </div>
            <div className="od-row">
              <span>Address</span>
              <span className="od-val">{order.address}</span>
            </div>
            <div className="od-row">
              <span>Payment</span>
              <span className="od-val">{order.paymentMethod}</span>
            </div>
            <div className="od-row">
              <span>Quantity</span>
              <span className="od-val">× {order.quantity}</span>
            </div>
            <div className="od-row total-od">
              <span>Total Paid</span>
              <span className="od-val">₹{order.totalPrice}</span>
            </div>
          </div>
        )}

        <button className="btn btn-primary btn-full" onClick={onNewOrder} style={{ marginTop: 20 }}>
          Build Another Burger 🍔
        </button>
      </div>
    </div>
  );
}
