//using class component
// import React from "react";
// import ReactDom from "react-dom/client";
// class App extends React.Component{
//     render(){
//         return(
//             <>
//             <h1>Welcome to React Components</h1>
//             <p>Here we are using Class Component</p>
//             </>
//         );
//     }
// }
// export default App;

//using functional component
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// function App(){
//     return(
//     <>
//     <h1>Welcome to React Components</h1>
//     <p>Here we are using Functional Component </p>
//     </>
//     );
// }
// export default App;


// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import CompX from './CompX';
// import CompOne from './ComponentsOne/CompOne';
// import CompTwo from './ComponentsOne/CompTwo';
// function App(){
//     return(
//     <>
//     <CompX/>
//     <CompOne/>
//     <CompTwo/>
//     </>
//     );
// }
// export default App;


// import React from 'react';
// import ReactDom from 'react-dom/client';
//import myName from './ExportsAndImports'; //default import
// import { lastName } from './ExportsAndImports'; //Named import
// import { midName } from './ExportsAndImports'; //Named import
//import { lastName,midName } from './ExportsAndImports'; //concised version of named import
//import myName,{lastName,midName} from './ExportsAndImports';//concised version or combination of default and named import
// function App(){
//     return(
//         <>
//         <h1>My name is {myName} {midName} {lastName}</h1>
        
//         </>
//     )
// }
// export default App;




// import React from 'react';
// import ReactDom from 'react-dom/client';
// import add,{sub} from './ExportsAndImports';
// let ans=add();
// let subAns=sub(50,30);
// function App(){
//     return(
//         <>
//         <h1>{ans}</h1>
//         <h1>{subAns}</h1>
//         </>
//     )
// }
// export default App;


// import React from "react";
// import ReactDom from "react-dom/client";
// import ExportsAndImports,{Hero} from "./ExportsAndImports";
// function App(){
//     return(
//         <>
// <ExportsAndImports/>
// <Hero/>
//         </>
//     )
// }
// export default App;



import React from "react";
 import ReactDOM from "react-dom/client";
 import Header from './Header';
 import Banner from './Banner';
 import Categories from './Categories'
 import FoodCard from "./FoodCard";
 import Offers from "./Offers";
 import Footer from "./Footer";
 function App(){
    return(
        <>
        <Header/>
        <Banner/>
        <Categories/>
        <FoodCard/>
        <Offers/>
        <Footer/>
        </>
    );
 }
 export default App;