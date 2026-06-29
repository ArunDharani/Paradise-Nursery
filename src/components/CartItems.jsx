import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from '../store/CartSlice';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);
  };

  const calculateTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckout = () => {
    alert('Checkout functionality is coming soon!');
  };

  return (
    <div>
      {/* Navbar duplicate representation for structural parity */}
      <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#2e7d32', padding: '15px 30px', color: 'white', alignItems: 'center' }}>
        <div className="nav-brand" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Paradise Nursery</div>
        <div className="nav-links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button onClick={() => window.location.reload()} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem' }}>Home</button>
          <button onClick={onContinueShopping} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem' }}>Plants</button>
          <button style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>
            🛒 Cart <span style={{ backgroundColor: 'red', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '5px' }}>{calculateTotalItems()}</span>
          </button>
        </div>
      </nav>

      {/* Main Cart Presentation */}
      <div className="cart-container" style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', color: '#2e7d32' }}>Your Shopping Cart</h2>
        <h4 style={{ textAlign: 'center' }}>Total Plants: {calculateTotalItems()}</h4>
        <h3 style={{ textAlign: 'center', margin: '20px 0' }}>Total Cost: ${calculateTotalAmount()}</h3>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <p style={{ textAlign: 'center', fontSize: '1.2rem', color: '#666' }}>Your cart is empty.</p>
          ) : (
            cartItems.map((item, idx) => (
              <div key={idx} className="cart-item-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '8px', marginBottom: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <img src={item.image} alt={item.name} style={{ width: '90px', height: '90px', objectFit: 'cover', borderRadius: '4px' }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                  <p style={{ margin: '0', color: '#555' }}>Unit Price: ${item.cost}</p>
                  <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#2e7d32' }}>Subtotal: ${item.cost * item.quantity}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button onClick={() => handleDecrement(item)} style={{ padding: '5px 10px', fontSize: '1rem', cursor: 'pointer' }}>-</button>
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)} style={{ padding: '5px 10px', fontSize: '1rem', cursor: 'pointer' }}>+</button>
                </div>
                <button onClick={() => handleRemove(item.name)} style={{ backgroundColor: '#d32f2f', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
              </div>
            ))
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
          <button onClick={onContinueShopping} style={{ border: '2px solid #2e7d32', backgroundColor: 'white', color: '#2e7d32', padding: '12px 24px', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>Continue Shopping</button>
          <button onClick={handleCheckout} style={{ backgroundColor: '#2e7d32', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;