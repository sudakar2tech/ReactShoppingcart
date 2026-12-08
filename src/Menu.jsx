import React from 'react';
import './Menu.css';
import { BrowserRouter as Router, Route, Link, Switch } from "react-router-dom";
import Fruits from './Fruits';
import Machines from './Machines';
import Clothes from './Clothes';

function Menu() { 
    const [cart, setCart] = React.useState({});

    const addToCart = (product) => {
        setCart(items => ({
            ...items,
            [product]: (items[product] || 0) + 1
        }));
    };

    const removeFromCart = (product) => {
        setCart(items => {
            const updatedItems = { ...items };
            const quantity = updatedItems[product] || 0;

            if (quantity <= 1) {
                delete updatedItems[product];
            } else {
                updatedItems[product] = quantity - 1;
            }

            return updatedItems;
        });
    };

    const totalItems = Object.values(cart).reduce((total, quantity) => total + quantity, 0);

    return (
        <div className="menu">
                       <Router>
            <nav className="menu-nav">
                   <h1>Shopping Cart</h1>
               
                    <Link to="/">Fruits</Link>
                    <Link to="/Machines">Machines</Link>
                    <Link to="/Clothes">Clothes</Link>
                   
               
            </nav>
            <Switch>
                <Route exact path="/">
                    <Fruits addToCart={addToCart} removeFromCart={removeFromCart} />
                </Route>
                <Route path="/Machines">
                    <Machines addToCart={addToCart} removeFromCart={removeFromCart} />
                </Route>
                <Route path="/Clothes">
                    <Clothes addToCart={addToCart} removeFromCart={removeFromCart} />
                </Route>
                </Switch>
                </Router>
                <nav class="rightnav">
<section className="cart-summary">
                        <h2>Cart ({totalItems})</h2>
                        {Object.keys(cart).length === 0 ? (
                            <p>Cart is empty.</p>
                        ) : (
                            <ul>
                                {Object.entries(cart).map(([product, quantity]) => (
                                    <li key={product}>
                                        {product}: {quantity}{' '}
                                        <button type="button" onClick={() => removeFromCart(product)}>
                                            Remove
                                        </button>
                                    </li>
                                ))}
                                <br/> <br/>
                                 <button type="button"> Check Out</button>
                            </ul>
                            
                        )}
                    </section>

                    

                </nav>
                 
            
        </div>
    );
  }

  export default Menu;