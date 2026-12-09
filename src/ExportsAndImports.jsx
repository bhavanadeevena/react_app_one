//exports
// let myName="Bhavana";
// let lastName="Deevena";
// let midName="Varma";
//export default myName; //default export
//export default lastName;❎

//Named Export
// export {lastName};
// export {midName};

//concised version of named export
// export {lastName,midName};


// function add(){
//     let a=20;
//     let b=30;
//     // console.log("sum is ",a+b); 
//     return `Sum =${a+b}`;
// }
// export default add;


// function sub(a,b){ 
//     return `Sub=${a-b}`;
// }
// export {sub};

import React from "react";
import ReactDom from "react-dom/client";
function ExportsAndImports(){
    return(
        <>
        <h1>I am Component</h1>
        </>
    )
}
function Hero(){
    return(
        <>
        <h1>I am Hero</h1>
        </>
    )
}
export default ExportsAndImports;
export {Hero}