import React from 'react';
import './Machines.css';
function Machines({ addToCart, removeFromCart }) {
    

    return (
        <div className="machines">
          
            
         <div className="buttoncart">
                <img className="imgcss" src="washingmachine.jpg" alt="washingmachine" />
                <h2>Washing Machine</h2>
                <button type="button" onClick={() => addToCart('Washing Machine')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Washing Machine')}>Remove from Cart</button>
            </div>
            <div className="buttoncart">
                <img className="imgcss" src="Refrigerator.jpg" alt="Refrigerator" />
                 <h2>Refrigerator</h2>
                <button type="button" onClick={() => addToCart('Refrigerator')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Refrigerator')}>Remove from Cart</button>
            </div>
            <div className="buttoncart">
                <img className="imgcss" src="owen.jpg" alt="Microwave Oven" />
                <h2>Microwave Oven</h2>
                <button type="button" onClick={() => addToCart('Microwave Oven')}>Add to Cart</button>
                <button type="button" onClick={() => removeFromCart('Microwave Oven')}>Remove from Cart</button>
            </div>
            </div>
    );
}

export default Machines;