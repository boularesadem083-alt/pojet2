import React, { useState, useEffect } from 'react';
import './Shop.css';
import { products as initialProducts } from './ProductsData'; 
import ProductCard from './ProductCard'; 
import RedModelWithBranch from './assets/téléchargement (10).png';
import BlueModel from './assets/téléchargement (13).png';
import { Link } from 'react-router-dom';
import SignUp from "./SignUp"; 
import { User, Heart, Settings, PlusCircle, X, Trash2, CreditCard } from 'lucide-react';

function Shop() {
  // --- States ---
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false); // حالة نافذة الدفع
  const [productList, setProductList] = useState(initialProducts); 
  const [currentUser, setCurrentUser] = useState(null); 
  const [showProfileInfo, setShowProfileInfo] = useState(false);
  const [isManageMode, setIsManageMode] = useState(false);

  // State for the new product form
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    image: '' 
  });

  // --- Functions ---
  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    setShowSignUp(false);
  };

  const handleOpenPayment = () => {
    setIsPaymentOpen(true);
    setSelectedProduct(null); // إغلاق تفاصيل المنتج لفتح الدفع
  };

  const handleAddProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/api/products', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });

      if (response.ok) {
        const addedProduct = await response.json();
        setProductList(prev => [...prev, addedProduct]); 
        setNewProduct({ name: '', price: '', description: '', image: '' });
        setShowAddProduct(false); 
        alert("Product added successfully!");
      } else {
        alert("Server error.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(`http://localhost:3001/api/products/${productId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setProductList(prev => prev.filter(item => item._id !== productId && item.id !== productId));
          alert("Product deleted successfully!");
        } else {
          alert("Failed to delete product from server.");
        }
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  return (
    <div className="shop-page-container">
      
      {/* Sidebar Menu Trigger */}
      <button onClick={() => setIsOpen(true)} className="menu-trigger">Menu</button>
      
      {/* Sidebar Navigation */}
      <div className={`sidebar-nav ${isOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={() => setIsOpen(false)}>close</button>
        
        <ul className="nav-links">
          {currentUser && currentUser.role === 'client' && (
            <li className="profile-item" onClick={() => setShowProfileInfo(!showProfileInfo)}>
              <User size={24} className="profile-icon-ui" />
              <span className="profile-text">Profile</span>
              {showProfileInfo && (
                <div className="profile-dropdown-info">
                  <p>Welcome, <strong>{currentUser.username}</strong></p>
                  <p>my purchases</p>
                  <div className="wishlist-link"><Heart size={16} color="red" /> Favorites</div>
                  <button className="edit-btn">Edit My Info</button>
                </div>
              )}
            </li>
          )}

          <li><Link to='/Maner'>Women</Link></li>
          <li><Link to='/Man'>Men</Link></li>
          <li><a href="#new">New collection</a></li>

          {currentUser?.role === 'admin' && (
            <li className="admin-section">
                <p className="admin-label">Admin Dashboard</p>
                <div className="admin-actions">
                  <button onClick={() => setShowAddProduct(true)}>
                    <PlusCircle size={16} /> Add Product
                  </button>
                  <button onClick={() => setIsManageMode(!isManageMode)}>
                    <Settings size={16} /> {isManageMode ? "Finish Managing" : "Manage Shop"}
                  </button>
                </div>
            </li>
          )}

          {!currentUser && <li onClick={() => setShowSignUp(true)} className="cursor-pointer">Sign In</li>}
          {currentUser && <li onClick={() => setCurrentUser(null)} className="logout-btn">Log Out</li>}
        </ul>
      </div>

      {/* Hero Section */}
      <div className="editorial-text-bg">
        <h1 className="main-title">New Collection</h1>
        <p className="sub-title">Spring 2026</p>
      </div>

      <div className="editorial-models-layer">
        <div className="model-column left">
          <img src={RedModelWithBranch} alt="Editorial 1" className="hero-img" />
        </div>
        <div className="model-column right">
          <img src={BlueModel} alt="Editorial 2" className="hero-img" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {productList.map((product) => (
          <div key={product._id || product.id || product.name} className="product-wrapper" style={{ position: 'relative' }}>
            
            {isManageMode && (
              <button 
                onClick={(e) => {
                  e.stopPropagation(); 
                  handleDeleteProduct(product._id || product.id);
                }}
                style={{
                  position: 'absolute', top: '10px', right: '10px', zIndex: 10,
                  background: 'white', border: 'none', borderRadius: '50%', padding: '5px',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.2)', cursor: 'pointer', color: 'red'
                }}
              >
                <Trash2 size={20} />
              </button>
            )}

            <div onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
              <ProductCard 
                  image={product.image} 
                  name={product.name} 
                  price={product.price} 
              />
            </div>
          </div>
        ))}
      </div>

      {/* MODAL: Product Details */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedProduct(null)}><X /></button>
            <div className="modal-body">
              <div className="modal-image-box">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>
              <div className="modal-info-box">
                <span className="brand-label">ABF BRANDING</span>
                <h2>{selectedProduct.name}</h2>
                <p className="price-tag">{selectedProduct.price} TND</p>
                <div className="desc-text">{selectedProduct.description || "Designed for elegance and modern comfort."}</div>
                {/* تم تعديل الزر هنا ليفتح نافذة الدفع */}
                <button className="add-to-cart-btn" onClick={handleOpenPayment}>Add to Bag</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Payment Window */}
      {isPaymentOpen && (
        <div className="modal-overlay" onClick={() => setIsPaymentOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '450px' }}>
            <button className="close-modal" onClick={() => setIsPaymentOpen(false)}><X /></button>
            <div className="modal-body" style={{ flexDirection: 'column', padding: '40px' }}>
              <h2 style={{ marginBottom: '10px', fontFamily: 'serif', fontSize: '24px' }}>Checkout</h2>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '30px' }}>Complete your purchase securely</p>
              
              <form className="payment-form" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <input type="text" placeholder="Card Number" style={{ borderBottom: '1px solid #ddd', padding: '10px 0', outline: 'none' }} />
                <div style={{ display: 'flex', gap: '15px' }}>
                  <input type="text" placeholder="MM/YY" style={{ borderBottom: '1px solid #ddd', padding: '10px 0', outline: 'none', flex: 1 }} />
                  <input type="text" placeholder="CVC" style={{ borderBottom: '1px solid #ddd', padding: '10px 0', outline: 'none', flex: 1 }} />
                </div>
                <button 
                  type="button" 
                  className="add-to-cart-btn" 
                  style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                  onClick={() => { alert("Payment Successful!"); setIsPaymentOpen(false); }}
                >
                  <CreditCard size={18} /> Confirm Payment
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add Product */}
      {showAddProduct && (
        <div className="modal-overlay" onClick={() => setShowAddProduct(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowAddProduct(false)}><X /></button>
            <div className="modal-body" style={{ flexDirection: 'column', padding: '30px' }}>
              <h2 style={{ marginBottom: '20px', fontFamily: 'serif' }}>Add New Product</h2>
              <form onSubmit={handleAddProductSubmit} className="add-product-form" style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
                <input 
                  type="text" 
                  placeholder="Product Name" 
                  required 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                />
                <input 
                  type="text" 
                  placeholder="Image URL from Web" 
                  required 
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                />
                <textarea 
                  placeholder="Product Description" 
                  required 
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
                <input 
                  type="number" 
                  placeholder="Price (TND)" 
                  required 
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                />
                <button type="submit" className="add-to-cart-btn">Publish Product</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Sign In / Sign Up */}
      {showSignUp && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="relative bg-white w-full max-w-4xl rounded-3xl p-8 shadow-2xl">
             <SignUp onClose={() => setShowSignUp(false)} onSuccess={handleLoginSuccess} /> 
             <button onClick={() => setShowSignUp(false)} className="absolute top-4 right-4 text-2xl"><X /></button>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default Shop;