import React from 'react';
import ReactDOM from 'react-dom/client';
let myStylingTwo={
    color:"Blue",
    backgroundColor:"black"
}
function CompTwo(){
    return(
    <>
    <h1 style={myStylingTwo}> Hi, I'm Component Two</h1>
    </>
    );
}
export default CompTwo;
