import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/CartSlice';
import CartItem from './CartItem';
import './ProductList.css'; // Add styling as needed

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Total quantity calculation for the cart icon badge
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?q=80&w=200", description: "Produces oxygen at night.", cost: 15 },
        { name: "Spider Plant", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=200", description: "Filters formaldehyde and xylene.", cost: 12 }
      ]
    },
    {
      category: "Low Light Plants",
      plants: [
        { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1632207691143-643c2a9a9361?q=80&w=200", description: "Thrives on neglect and low light.", cost: 20 },
        { name: "Pothos", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=200", description: "Easy to grow trailing vine.", cost: 10 }
      ]
    },
    {
      category: "Aromatic Plants",
      plants: [
        { name: "Lavender", image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=200", description: "Calming scent, great for relaxation.", cost: 18 },
        { name: "Mint", image: "https://images.unsplash.com/photo-1608555859503-a101c62f37b0?q=80&w=200", description: "Refreshing aroma, great for culinary use.", cost: 8 }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  if (showCart) {
    return <CartItem onContinueShopping={() => setShowCart(false)} />;
  }

  return (
    <div>
      {/* Navigation Header */}
      <nav className="navbar" style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#2e7d32', padding: '15px 30px', color: 'white', alignItems: 'center' }}>
        <div className="nav-brand" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Paradise Nursery</div>
        <div className="nav-links" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <button onClick={() => window.location.reload()} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem' }}>Home</button>
          <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>Plants</button>
          <button onClick={() => setShowCart(true)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1rem', position: 'relative' }}>
            🛒 Cart <span style={{ backgroundColor: 'red', borderRadius: '50%', padding: '2px 6px', fontSize: '0.8rem', marginLeft: '5px' }}>{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {/* Product Grid */}
      <div className="product-container" style={{ padding: '30px' }}>
        {plantsArray.map((cat, idx) => (
          <div key={idx} className="category-section" style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#2e7d32', borderBottom: '2px solid #2e7d32', paddingBottom: '10px' }}>{cat.category}</h2>
            <div className="plants-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
              {cat.plants.map((plant, pIdx) => (
                <div key={pIdx} className="plant-card" style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '15px', width: '220px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                  <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px' }} />
                  <h3 style={{ margin: '10px 0 5px 0' }}>{plant.name}</h3>
                  <p style={{ fontSize: '0.9rem', color: '#666', minHeight: '40px' }}>{plant.description}</p>
                  <p style={{ fontWeight: 'bold', fontSize: '1.1rem', margin: '10px 0' }}>${plant.cost}</p>
                  <button 
                    onClick={() => handleAddToCart(plant)}
                    disabled={isPlantInCart(plant.name)}
                    style={{
                      backgroundColor: isPlantInCart(plant.name) ? '#9e9e9e' : '#2e7d32',
                      color: 'white',
                      border: 'none',
                      padding: '8px 16px',
                      borderRadius: '4px',
                      cursor: isPlantInCart(plant.name) ? 'not-allowed' : 'pointer',
                      width: '100%'
                    }}
                  >
                    {isPlantInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;