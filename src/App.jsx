import React, { useState } from 'react';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content" style={{ textAlign: 'center', color: 'white', padding: '40px 20px', background: 'rgba(0,0,0,0.5)', borderRadius: '10px', maxWidth: '700px' }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Paradise Nursery</h1>
            <p style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '20px' }}>Where Greenery Meets Serenity</p>
            <hr style={{ width: '50%', marginBottom: '25px' }} />
            <AboutUs />
            <button 
              onClick={() => setShowProductList(true)} 
              className="get-started-btn"
              style={{ backgroundColor: '#2e7d32', color: 'white', border: 'none', padding: '15px 30px', fontSize: '1.2rem', borderRadius: '5px', cursor: 'pointer', marginTop: '20px', fontWeight: 'bold', transition: '0.3s' }}
            >
              Get Started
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