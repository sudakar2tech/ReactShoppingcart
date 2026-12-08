import React from 'react';
import './Clothes.css';
function Clothes({ addToCart, removeFromCart }) {
  

    return (   
        <div className="clothes">
           
           
            <div className="buttoncart">
                <img className="imgcss" src="shirt.jpg" alt="shirt" /> 
                <h2>Shirt</h2>
                <button type="button" onClick={() => addToCart('Shirt')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Shirt')}>Remove from Cart</button>
            </div>
            <div className="buttoncart">
                <img className="imgcss" src="Pants.jpg" alt="Pants" />
                 <h2>Pants</h2>
                <button type="button" onClick={() => addToCart('Pants')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Pants')}>Remove from Cart</button>
            </div>
            <div className="buttoncart">
               
                <img className="imgcss" src="dress.jpg" alt="Dress" />
                 <h2>Dress</h2>
                <button type="button" onClick={() => addToCart('Dress')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Dress')}>Remove from Cart</button>
            </div>
        </div>
       
    );
}

export default Clothes;