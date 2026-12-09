import React from 'react';
import './FoodCard.css';

const foodItems = [
    {
        id: 1,
        name: 'Margherita Pizza',
        price: 249,
        description: 'Classic cheese & tomato',
        rating: 4.5,
        time: '25-30 min',
        image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600',
        alt: 'Margherita Pizza'
    },
    {
        id: 2,
        name: 'Cheese Burger',
        price: 149,
        description: 'Juicy and full of flavour',
        rating: 4.3,
        time: '20-25 min',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
        alt: 'Cheese Burger'
    },
    {
        id: 3,
        name: 'Chicken Biryani',
        price: 299,
        description: 'Aromatic dum biryani',
        rating: 4.8,
        time: '30-35 min',
        image: 'https://images.unsplash.com/photo-1716550781939-beb7d7247aae?w=600',
        alt: 'Chicken Biryani'
    },
    {
        id: 4,
        name: 'Chocolate Brownie',
        price: 99,
        description: 'Rich and fudgy delight',
        rating: 4.6,
        time: '15-20 min',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600',
        alt: 'Chocolate Brownie'
    },
    {
        id: 5,
        name: 'Pasta Alfredo',
        price: 199,
        description: 'Creamy white sauce pasta',
        rating: 4.7,
        time: '20-25 min',
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600',
        alt: 'Pasta Alfredo'
    },
    {
        id: 6,
        name: 'French Fries',
        price: 99,
        description: 'Crispy golden potato fries',
        rating: 4.4,
        time: '15-20 min',
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
        alt: 'French Fries'
    },
    {
        id: 7,
        name: 'Chicken Tikka',
        price: 249,
        description: 'Smoky and spicy grilled chicken',
        rating: 4.7,
        time: '25-30 min',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600',
        alt: 'Chicken Tikka'
    },
    {
        id: 8,
        name: 'Chocolate Cake',
        price: 149,
        description: 'Soft cake with chocolate frosting',
        rating: 4.8,
        time: '15-20 min',
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
        alt: 'Chocolate Cake'
    },
    {
        id: 9,
        name: 'Veg Sandwich',
        price: 129,
        description: 'Fresh veggies with creamy filling',
        rating: 4.2,
        time: '15-20 min',
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
        alt: 'Vegetable Sandwich'
    },
    {
        id: 10,
        name: 'Chicken Momos',
        price: 179,
        description: 'Steamed dumplings with spicy dip',
        rating: 4.6,
        time: '20-25 min',
        image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600',
        alt: 'Chicken Momos'
    },
    {
        id: 11,
        name: 'Masala Dosa',
        price: 119,
        description: 'Crispy dosa with potato masala',
        rating: 4.5,
        time: '20-25 min',
        image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600',
        alt: 'Masala Dosa'
    },
    {
        id: 12,
        name: 'Chocolate Ice Cream',
        price: 89,
        description: 'Smooth and creamy chocolate scoop',
        rating: 4.7,
        time: '10-15 min',
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600',
        alt: 'Chocolate Ice Cream'
    }
];

function FoodCard() {
    return (
        <div id="food">

            <div className="foodHeader">
                <div>
                    <h3 id="sub">CUSTOMER FAVOURITES</h3>
                    <h1 id="main">Popular dishes</h1>
                </div>

                <h3 id="sideHead">
                    Fresh picks, loved by everyone.
                </h3>
            </div>

            <div id="box">

                {foodItems.map((food) => (
                    <div className="foodCard" key={food.id}>

                        <img
                            src={food.image}
                            alt={food.alt}
                        />

                        <div className="details">

                            <div className="title">
                                <h3 className="name">
                                    {food.name}
                                </h3>

                                <p className="price">
                                    ₹{food.price}
                                </p>
                            </div>

                            <p className="des">
                                {food.description}
                            </p>

                            <div className="bottom">
                                <p className="rating">
                                    ⭐ {food.rating}
                                </p>

                                <p className="time">
                                    {food.time}
                                </p>
                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default FoodCard;