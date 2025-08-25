import React from "react"
import Item from "./Item"
import "../css/Body.css";

function Body(){
    return(
        <div className="body-container">
            <h2>nuestro menu</h2>
            {/* Sección Dulce */}
      <h2>Dulce</h2>
      <Item producto="Alfajor de pistacho" precio={8300} />
      <Item producto="Porción cheesecake" precio={9120} />
      <Item producto="Brownie con nuez" precio={7800} />
      <Item producto="Tarta de frutos rojos" precio={8600} />

      {/* Sección Salado */}
      <h2>Salado</h2>
      <Item producto="Medialuna J y Q" precio={5100} />
      <Item producto="Tostado capresse" precio={7400} />
      <Item producto="Sándwich de pollo" precio={8150} />

      {/* Bebidas */}
      <h2>Bebidas</h2>
      <Item producto="Café americano" precio={2900} />
      <Item producto="Latte" precio={3600} />
      <Item producto="Limonada con menta" precio={4200} />
        </div>
    )
}
export default Body