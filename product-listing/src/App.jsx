import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const[products, setProducts] = useState(null);
  // loader 
  const[loader,setLoader]= useState(true);
  // useEffect to fetch the data https://api.freeapi.app/api/v1/public/randomproducts

  useEffect(()=>{
    const getProduct = async()=>{
      try {
          const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts');
        const obj = await response.json();

        setProducts(obj.data.data);
      } catch (error) {
          console.log(error)
      }finally{
        setLoader(false)
      }
    }
    getProduct();
  },[]);


  return (
    <div className="app-container">
      <div className="header">
        <h1> Product Store</h1>
        <p>Discover amazing products curated just for you</p>
      </div>

      {loader ? (
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        </div>
      ) : (
        <div>
          {products && products.length > 0 ? (
            <div className="products-grid">
              {products.map((product, idx) => (
                <div key={idx} className="product-card">
                  <div className="product-image">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.title} />
                    ) : (
                      <div className="image-placeholder">📦</div>
                    )}
                  </div>
                  <div className="product-content">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <div className="rating-container">
                        <span className="star-icon">⭐</span>
                        <span className="rating-value">{product.rating || 'N/A'}</span>
                      </div>
                      <button className="add-to-cart-btn">Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products available</h2>
              <p>Try refreshing the page</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default App
