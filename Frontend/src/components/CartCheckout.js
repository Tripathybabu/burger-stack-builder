import React, { useState } from 'react';
import axios from 'axios';
import './CartCheckout.css';
import { SLICE_CONFIG, PLATFORM_FEE, BREAD_COLOR } from '../constants';

const PAYMENT_METHODS = ['UPI', 'Cash', 'COD', 'Net Banking'];

function validate(form) {
  const errors = {};
  if (!form.customerName.trim()) errors.customerName = 'Name is required';
  else if (form.customerName.trim().length < 2) errors.customerName = 'Name too short';

  if (!form.mobile.trim()) errors.mobile = 'Mobile is required';
  else if (!/^\d{10}$/.test(form.mobile.trim()))
    errors.mobile = 'Enter valid 10-digit mobile number';

  if (!form.address.trim()) errors.address = 'Address is required';
  else if (form.address.trim().length < 10)
    errors.address = 'Please enter a complete address';

  if (!form.paymentMethod) errors.paymentMethod = 'Select a payment method';

  return errors;
}

export default function CartCheckout({ slices, quantity, totalPrice, onBack, onSuccess }) {
  const [form, setForm] = useState({
    customerName: '',
    mobile: '',
    address: '',
    paymentMethod: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const innerSlices = slices.slice(1, slices.length - 1);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setServerError('');
    try {
      const res = await axios.post('/api/orders', {
        customerName: form.customerName.trim(),
        mobile: form.mobile.trim(),
        address: form.address.trim(),
        paymentMethod: form.paymentMethod,
        slices,
        quantity,
        totalPrice,
      });
      onSuccess(res.data.order);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cartcheckout-page">
      <div className="cartcheckout-layout">

        {/* ── LEFT: Cart Summary ── */}
        <div className="cc-left card">
          <div className="card-title">🛒 Your Cart</div>

          <div className="cc-section-label">Burger Configuration · Slice Stack</div>
          <div className="cc-stack">
            {slices.map((slice, i) => {
              const isBread = slice === 'Bread';
              const color = isBread ? BREAD_COLOR : (SLICE_CONFIG[slice]?.color || '#888');
              const isTop = i === 0;
              return (
                <div
                  key={i}
                  className={`cc-slice ${isBread ? (isTop ? 'cc-bread-top' : 'cc-bread-bottom') : ''}`}
                  style={{ background: color }}
                >
                  <span className="cc-slice-name">
                    {isBread ? '🍞 Bread' : `${SLICE_CONFIG[slice]?.emoji} ${slice}`}
                  </span>
                  {!isBread && (
                    <span className="cc-slice-price">₹{SLICE_CONFIG[slice]?.price}</span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="cc-summary">
            <div className="cc-row">
              <span>Burger Quantity</span>
              <span>× {quantity}</span>
            </div>
            <div className="cc-row">
              <span>Slices</span>
              <span>{innerSlices.length} items</span>
            </div>
            <div className="cc-row">
              <span>Platform Fee</span>
              <span>₹{PLATFORM_FEE}</span>
            </div>
            {/* Address shown in cart as required */}
            <div className="cc-row cc-address-row">
              <span>Delivery Address</span>
              <span className="cc-address-val">
                {form.address.trim() || <span className="cc-address-placeholder">Enter address →</span>}
              </span>
            </div>
            <div className="cc-row cc-total">
              <span>Total Price</span>
              <span>₹{totalPrice}</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Checkout Form ── */}
        <div className="cc-right card">
          <div className="card-title">📋 Checkout Details</div>

          {serverError && <div className="server-error">{serverError}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text" name="customerName" value={form.customerName}
                onChange={handleChange} placeholder="Enter your full name"
                className={errors.customerName ? 'error' : ''}
              />
              {errors.customerName && <div className="error-text">{errors.customerName}</div>}
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel" name="mobile" value={form.mobile}
                onChange={handleChange} placeholder="10-digit mobile number"
                maxLength={10} className={errors.mobile ? 'error' : ''}
              />
              {errors.mobile && <div className="error-text">{errors.mobile}</div>}
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <textarea
                name="address" value={form.address}
                onChange={handleChange}
                placeholder="House/flat no., street, city, pincode"
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <div className="error-text">{errors.address}</div>}
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <div className="payment-options">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method}
                    className={`payment-option ${form.paymentMethod === method ? 'selected' : ''}`}
                  >
                    <input
                      type="radio" name="paymentMethod" value={method}
                      checked={form.paymentMethod === method} onChange={handleChange}
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
              {errors.paymentMethod && <div className="error-text">{errors.paymentMethod}</div>}
            </div>

            <div className="cc-actions">
              <button type="button" className="btn btn-secondary" onClick={onBack}>
                ← Edit Burger
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading || slices.length <= 2}>
                {loading ? 'Placing Order...' : 'Place Order 🍔'}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
