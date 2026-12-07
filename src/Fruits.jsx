import React from 'react';
import './Fruits.css';
function Fruits() {
    const[cart , setCart]= React.useState(0);
     const[cartmango, setCartmango]=React.useState(0);

    let cartCount = 0;
    let cartCountmango=0;
    var fruits;
    let content;

    const addtoCartMango=(e)=>
        {
            e.preventDefault();
            cartCountmango = cartmango;
            cartCountmango++;
            setCartmango(cartCountmango) ;
            content="mango";
        } 


    const addtoCart=(e)=>
    {
        e.preventDefault();
        cartCount = cart;
        cartCount++;
        setCart(cartCount);
        content="apple";
        
        
    }
    const RemovefromCart = (e) =>
    {
        e.preventDefault();
        cartCount = cart;
        if(cartCount >0)
        {
        cartCount--;
        setCart(cartCount);
        }
    }

   


    return (
        
        <div className="fruits">
            
           
           
            
           <div class="buttoncart">
            <img class="imgcss" src="apple.jpg" alt="Apple" /> 
                      <button type="button" onClick={addtoCart}>Add to Cart</button>
                      <button type="button" onClick={RemovefromCart}>Remove from Cart</button>
           </div>            
           
            
            <div class="buttoncart">
                 <img class="imgcss" src="mango.jpg" alt="Mango" />
                      <button type="button" onClick={addtoCartMango}>Add to Cart</button>
                      <button type="button">Remove from Cart</button>
           </div>
             <div class="divheader">


               <h2>Fruits</h2>

               
               <h1></h1>


                {(() => {
      if (content ="apple") return <h1>{cart}</h1>;
         if (content ="mango") return  <h1>{cartmango}</h1>;
     

    })()}
    
            </div>
            
        </div>
    );
}
export default Fruits;