import React from 'react';
import ReactDOM from "react-dom/client";
import './Banner.css';

function Banner() {
    return (
        <>
            <div id="all">
                <div id="left">

                    <h2 id="head">GOOD FOOD GOOD MOOD</h2>

                    <h1 id="bold">
                        Delicious food,
                        <br />
                        Delivered to your door!
                    </h1>

                    <p id="para">
                        Discover your favourite meals from the best
                        restaurants around you.
                    </p>

                    <div id="search">
                        <input
                            type="text"
                            placeholder="Search your favourite food..."
                        />

                        <button>Search</button>
                    </div>

                </div>

                <div id="right">
                    <img
                        src="https://media.istockphoto.com/id/187248625/photo/pepperoni-pizza.webp?a=1&b=1&s=612x612&w=0&k=20&c=clncU414Y_vfH-OoUqiwy5AnZRwBpeSehVqJkD9SvKU="
                        alt="Delicious pizza"
                    />
                </div>

            </div>
        </>
    );
}

export default Banner;