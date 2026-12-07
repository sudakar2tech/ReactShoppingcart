import './Menu.css';
import { BrowserRouter as Router, Route, Link, Switch } from "react-router-dom";
import Fruits from './Fruits';
import Machines from './Machines';
import Clothes from './Clothes';

function Menu() { 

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
                <Route exact path="/"> <Fruits /> </Route>
                <Route path="/Machines"> <Machines /> </Route>
                <Route path="/Clothes"> <Clothes /> </Route>
                </Switch>
                </Router>
            
        </div>
    );
  }

  export default Menu;