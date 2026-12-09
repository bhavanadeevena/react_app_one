import React from "react";
import ReactDOM from 'react-dom/client'
import './Footer.css';
function Footer(){
    return(
<>
<div id="footer">
    <div id="left">
        <h1 id="head">Fullstack Foodie <div id="orangehead">Hub</div></h1>
        <p id="para">Bringing happiness to tour table.one meal at a time</p>
    </div>
    <div id="right">
        <div id="explore">
            <h2 id="ex">Explore</h2>
            <p id="home">Home.Menu.Offers</p>
             </div>
             <div id="con">
                <h3 id="cont">Contact</h3>
                <p id="email">hello@fullstackfoodie
                    <br/>
                    +8344544224
                </p>

             </div>
    </div>
</div>
</>
    );
}
export default Footer;