import React from 'react';
import './Fruits.css';
function Fruits({ addToCart, removeFromCart }) {
    return (
        <div className="fruits">
            <div className="buttoncart">
                <img className="imgcss" src="apple.jpg" alt="Apple" />
                <h2>Apple</h2>
                <button type="button" onClick={() => addToCart('Apple')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Apple')}>Remove from Cart</button>
            </div>
            
            <div className="buttoncart">
                <img className="imgcss" src="mango.jpg" alt="Mango" />
                <h2>Mango</h2>
                <button type="button" onClick={() => addToCart('Mango')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Mango')}>Remove from Cart</button>
            </div>

             <div className="buttoncart">
                <img className="imgcss" src="grapes.jpg" alt="grapes" />
                <h2>Grapes</h2>
                <button type="button" onClick={() => addToCart('Grapes')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Grapes')}>Remove from Cart</button>
            </div>
        </div>
    );
}

export default Fruits;