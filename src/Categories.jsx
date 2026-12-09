import React from 'react';
import './Categories.css';

function Categories() {
    return (
        <>
            <div id="categories">
                <h2 id="sub">EXPLORE</h2>
                <h1 id="mhead">Browse by category</h1>
                <p id="sideHead">
                    Something delicious for every craving.
                </p>
                <div id="box">
                    <div id="box1">
                        <p className="emoji">🍕</p>
                        <h3 className="content">Pizza</h3>
                    </div>
                    <div id="box2">
                        <p className="emoji">🍔</p>
                        <h3 className="content">Burgers</h3>
                    </div>
                    <div id="box3">
                        <p className="emoji">🍛</p>
                        <h3 className="content">Biryani</h3>
                    </div>
                    <div id="box4">
                        <p className="emoji">🍰</p>
                        <h3 className="content">Desserts</h3>
                    </div>
                </div>
            </div>
        </>
    );
}
export default Categories;