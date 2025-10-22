'use client'

import { useState } from 'react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  emoji: string
}

const products: Product[] = [
  { id: 1, name: 'Classic White Tee', description: 'Essential cotton t-shirt', price: 29.99, emoji: '👕' },
  { id: 2, name: 'Denim Jacket', description: 'Vintage-inspired denim', price: 89.99, emoji: '🧥' },
  { id: 3, name: 'Summer Dress', description: 'Flowy floral pattern', price: 79.99, emoji: '👗' },
  { id: 4, name: 'Slim Fit Jeans', description: 'Modern stretch denim', price: 69.99, emoji: '👖' },
  { id: 5, name: 'Hoodie', description: 'Cozy cotton blend', price: 59.99, emoji: '🧥' },
  { id: 6, name: 'Sneakers', description: 'Comfortable all-day wear', price: 99.99, emoji: '👟' },
  { id: 7, name: 'Baseball Cap', description: 'Adjustable cotton cap', price: 24.99, emoji: '🧢' },
  { id: 8, name: 'Leather Boots', description: 'Premium leather', price: 149.99, emoji: '🥾' },
]

const categories = [
  { name: "Men's Fashion", emoji: '👔', desc: 'Stylish & comfortable' },
  { name: "Women's Fashion", emoji: '👗', desc: 'Elegant & trendy' },
  { name: 'Accessories', emoji: '👜', desc: 'Complete your look' },
  { name: 'Footwear', emoji: '👟', desc: 'Step in style' },
]

export default function Home() {
  const [cart, setCart] = useState<number>(0)

  const addToCart = () => {
    setCart(cart + 1)
  }

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="logo">StyleHub</div>
          <nav className="nav">
            <a href="#shop">Shop</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <button className="cart-btn">Cart ({cart})</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Elevate Your Style</h1>
          <p>Discover premium clothing for every occasion</p>
          <button className="cta-btn" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="category-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-image">{category.emoji}</div>
                <div className="category-content">
                  <h3 className="category-title">{category.name}</h3>
                  <p className="category-desc">{category.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.emoji}</div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <button className="add-to-cart" onClick={addToCart}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>About StyleHub</h3>
              <ul>
                <li>Our Story</li>
                <li>Careers</li>
                <li>Press</li>
                <li>Sustainability</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Customer Service</h3>
              <ul>
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns</li>
                <li>Size Guide</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Shop</h3>
              <ul>
                <li>New Arrivals</li>
                <li>Best Sellers</li>
                <li>Sale</li>
                <li>Gift Cards</li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Connect</h3>
              <ul>
                <li>Instagram</li>
                <li>Facebook</li>
                <li>Twitter</li>
                <li>Pinterest</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 StyleHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
