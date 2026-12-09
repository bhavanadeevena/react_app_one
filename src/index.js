//first way- DOM Manipulation
//creating h1 element using DOm by using js
// let elem=document.getElementById("h1");
// //adding content to the element
// elem.innerText="Welcome to React using Index.js--DOM Manipulation"
// //accessing div element--> which has id root
// document.getElementById("root").appendChild(elem);


//second way using react& react dom
// let React=require("react");
// let ReactDOM=require("react-dom");//render()
// ReactDOM.render(<h1>Welcome to js using react and react-dom</h1>,document.getElementById('root'),()=>{
//   console.log("I am a callback function");
// })


//third  way 
//prior to es
//let React=require("react");
//let ReactDOM=require("react-dom");//render()
//WITH ES6
// import React from "react";
// import ReactDOM from "react-dom";

// let ReactDOM=require("react-dom");//render()
// ReactDOM.render(<h1>Welcome to js using react and react-dom</h1>,document.getElementById('root'),()=>{
//   console.log("I am a callback function");
// })


// import React from "react";
// import ReactDOM from "react-dom/client";
// let myRootElem=ReactDOM.createRoot(document.getElementById("root"));// --> where to show
// myRootElem.render(<h1>Welcome to React using createRoot</h1>); // --> what to show

//concised Version
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render(<h1>Welcome to React using createRoot</h1>); // --> what to show


//wrapping in array
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render([<h1>Welcome to React using createRoot</h1>,
//     <h2>Hii, This is just a beginning</h2>,
//     <p>So we need to wrait in any other elements.</p>
// ]); // --> what to show

//wrapping in html element -- div
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render(<div>
//     <h1>Welcome to React using createRoot</h1>
//     <h2>Hii, This is just a beginning</h2>
//     <p>So we need to wrait in any other elements.</p>
// </div>,
// ); 


//wrapping in fragment tags
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render(<React.Fragment>
//     <h1>Welcome to React using createRoot</h1>
//     <h2>Hii, This is just a beginning</h2>
//     <p>So we need to wrait in any other elements.</p>
// </React.Fragment>,
// ); //what to show                                                                                                                                                                            

//short hand form for React.Fragment is using empty Angular brackets
// import React from "react";
// import ReactDOM from "react-dom/client";
// ReactDOM.createRoot(document.getElementById("root")).render(<>
//     <h1>Welcome to React using createRoot</h1>
//     <h2>Hii, This is just a beginning</h2>
//     <p>So we need to wrait in any other elements.</p>
// </>,
// ); //what to show




// import React from "react";
// import ReactDOM from "react-dom/client";
// let myName="Mini";
// ReactDOM.createRoot(document.getElementById("root")).render(<>
//     <h1>Good Morning,{myName}</h1>
// </>,
// // );


// import React from "react";
// import ReactDOM from "react-dom/client";
// let myName="Hero";
// let urName="Heroine";
// let a=100;
// let b=300;
// let c=600;
// let sum=a+b+c;
// ReactDOM.createRoot(document.getElementById("root")).render(<>
//     <h1>{urName}: Hi, {myName}!</h1>
//     <h1>{myName}: Hello, {urName}!</h1>
//    <p>{urName}: How much did you spend yesterday?</p>
//    <p>{myName}: I spent {a}Rs on coffee,{b}Rs on KFC,{c} on other Expenses.  </p>
//    <p>{urName}:Okay!, your total expenses are {sum}Rs</p>
//    <p>{myName}: Yes! that's correct i'll try to spend less next time</p>
// </>,
// );

// import React from "react";
// import ReactDOM from "react-dom/client";
// import './index.css';
// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>
//    {/*<h1 contentEditable="true"> Welcome to React using createRoot</h1>*/} 

//    <h1 id="head">Welcome to React using Css Styling</h1>
//    <div className="imgDiv">
//     <img src="https://picsum.photos/200/300" alt="random"/>
//    </div>
//     <p>Hii, This image looks beautiful</p>
//     </>,
// );


// import React from "react";
// import ReactDOM from "react-dom/client";
// //internal css
// //js object--> css object
// let handleObj={
//     color:"brown",
//     backgroundColor:"bisque",
//     textAlign: "center"
// }
// let imgObj={
//      display: "flex",
//     flexDirection: "row",
//     justifyContent:"center",
//     alignItems: "center"
// }
// let pObj={
//     textAlign: "center",
//     color:"black",
//     backgroundColor:"gray"
// }
// ReactDOM.createRoot(document.getElementById("root")).render(
//     <>
//    {/*<h1 contentEditable="true"> Welcome to React using createRoot</h1>*/} 

//    <h1 style={handleObj}>Welcome to React using Css Styling</h1>
//    <div style={imgObj}>
//     <img src="https://picsum.photos/200/300" alt="random"/>
//    </div>
//     <p style={pObj}>Hii, This image looks beautiful</p>
//     </>,
// );


// import React, { useEffect, useState } from "react";
// import ReactDOM from "react-dom/client";
// import "./index.css";

// function App() {
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const hour = currentTime.getHours();

//   let greet = "";
//   let message = "";
//   let emoji = "";
//   let period = "";
//   let styling = {};

//   if (hour >= 5 && hour < 12) {
//     greet = "Good Morning!";
//     message = "Wake up with a smile. Today is full of new possibilities!";
//     emoji = "🌅";
//     period = "MORNING VIBES";
//     styling = {
//       background: "linear-gradient(135deg, #EAF4FF, #FFEEF5, #F3F0FF)",
//       color: "#713f12"
//     };
//   } 
//   else if (hour >= 12 && hour < 17) {
//     greet = "Good Afternoon!";
//     message = "Keep going! Your hard work will create beautiful results.";
//     emoji = "🌞";
//     period = "AFTERNOON ENERGY";
//     styling = {
//       background: "linear-gradient(135deg, #5d89c1, #3379a7)",
//       color: "#2b3f76"
//     };
//   } 
//   else if (hour >= 17 && hour < 21) {
//     greet = "Good Evening!";
//     message = "Relax and enjoy the beautiful moments of today.";
//     emoji = "🌇";
//     period = "EVENING RELAX";
//     styling = {
//       background: "linear-gradient(135deg, #e84a83, #d946a0)",
//       color: "#9d174d"
//     };
//   } 
//   else {
//     greet = "Good Night!";
//     message = "Rest well. Tomorrow is another beautiful beginning.";
//     emoji = "🌙";
//     period = "SWEET DREAMS";
//     styling = {
//       background: "linear-gradient(135deg, #172554, #334155)",
//       color: "#1e293b"
//     };
//   }

//   const date = currentTime.toDateString();

//   const time = currentTime.toLocaleTimeString("en-US", {
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit"
//   });

//   return (
//     <div className="app" style={styling}>
//       <header className="header">
//         <h1>MY DAY<span>.</span></h1>
//         <h4>YOUR PERSONAL DAILY COMPANION</h4>
//       </header>

//       <div className="card">
//         <p className="period">{period}</p>

//         <div className="emoji">{emoji}</div>

//         <h2>{greet}</h2>

//         <p className="message">{message}</p>

//         <hr />

//         <div className="details">
//           <div className="detail-box">
//             <div className="detail-icon">🗓️</div>
//             <h4>DATE</h4>
//             <p>{date}</p>
//           </div>

//           <div className="detail-box">
//             <div className="detail-icon">⏰</div>
//             <h4>TIME</h4>
//             <p>{time}</p>
//           </div>
//         </div>

//         <button
//           className="amazing-btn"
//           onClick={() => alert("Make today amazing! ✨")}
//         >
//           MAKE TODAY AMAZING ✨
//         </button>
//       </div>

//       <footer>
//         Designed with love | Have a beautiful day!
//       </footer>
//     </div>
//   );
// }

// const root = ReactDOM.createRoot(
//   document.getElementById("root")
// );

// root.render(<App />);


import React from "react";
import ReactDom from "react-dom/client";
import App from "./App";
ReactDom.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
   <App/>
    </React.StrictMode>   
);
