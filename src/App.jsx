import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  return (
    <div className="container">
      <h1>Products</h1>

      {products.map(item => (
        <div className="card" key={item.id}>
          <p>{item.id}</p>
          <p>{item.title}</p>
          <p>{item.price}</p>
          <p> {item.brand}</p>

          <img src={item.thumbnail} alt={item.title} />
        </div>
      ))}
    </div>
  );
}

export default App;
