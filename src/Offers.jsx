import React from 'react';
import ReactDOM from 'react-dom/client';
import './Offers.css';

function Offers(){
    return(
        <>
        <div id="offers">

            <div id="left">
                <h3 id="sub">LIMITED TIME OFFERS</h3>
                <h1 id="offerMain">Good food deserves
                    <br/>a great deal!
                </h1>
                <h3 id="dis">Enjoy 20% OFF on your first order.</h3>
                <div id="coupan">
                    <p id="disount">Use code FIRST20</p>
                </div>
            </div>
            <div id="right">
                <div id="cir">
                    20%<br/>
                    <p id="off">OFF</p>
                </div>
            </div>
        </div>
        </>
    );
}
export default Offers;