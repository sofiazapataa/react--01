import React from "react";
import "../css/Navbar.css";
function Navbar(){
    return(
         <nav className="navbar">
            <h2 className="navbar-logo">Planta Baja</h2>
            <div className="navbar-links">
                <h2>Carrito</h2>
                <h2>Menú</h2>
            </div>
        </nav>
    )
}
export default Navbar