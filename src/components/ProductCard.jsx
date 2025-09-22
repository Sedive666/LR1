import React, { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ name, price, image }) => {
  const [count, setCount] = useState(0)

  const handleAddToCart = () => {
    setCount(count + 1)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price)
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />
        {count > 0 && (
          <div className="product-badge">
            {count}
          </div>
        )}
      </div>
      
      <div className="product-content">
        <h3 className="product-name">{name}</h3>
        <p className="product-price">{formatPrice(price)} ₽</p>
        
        <div className="product-actions">
          <button 
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
          Добавить в корзину
          </button>
        </div>

        {count > 0 && (
          <div className="counter-info">
            <span className="counter-label">В корзине:</span>
            <span className="counter-value">{count} штук.</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductCard