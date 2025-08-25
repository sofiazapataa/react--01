import React from "react";
import "../css/Item.css";

function Item({producto,precio}){
    return(
        <div className="item-card">
             <h2 className="item-name">productos:{producto}</h2>
             <h2 className="item-price">precio: ${precio}</h2>
        </div>
    )
}
export default Item