import React from "react";
import products from "./data";
import "./App.css";

function App() {
  return (
        
   

 


    <div className="container">

 <header className='container'>
  <img src="./Logo.png" alt="" />

  <nav>
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">Home</a></li>
      <li><a href="#">Home</a></li>
      <li><a href="#">Home</a></li>
    </ul>
  </nav>
  <hr />
 </header>


      <h1>Products</h1>
      <div className="grid">
        {products.map((item) => (
          <div key={item.id} className="card">
            <img src={item.img} alt={item.name} className="product-img" />
            <button className='btn'>Add to Cart</button>
            <h3>{item.name}</h3>
            <p className="price">${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
