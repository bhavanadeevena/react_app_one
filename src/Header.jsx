import React from "react";
import ReactDOM from "react-dom/client";
import './Header.css';
function Header(){

    return(
        <>
        <div id="main">
        <h2>FullStack Foodie<div>Hub</div></h2>
        <div id="nav">
        <a>Home</a>
        <a>Menu</a>
        <a>Offers</a>
        <a>About</a>
        </div>
       <button id="login">Login</button>
        </div>
        </>
    );
}
export default Header;