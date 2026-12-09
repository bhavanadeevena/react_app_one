import React from 'react';
import ReactDOM from 'react-dom/client';
let myStylingTwo={
    color:"Blue",
    backgroundColor:"black"
}
function CompOne(){
    return(
    <>
    <h1 style={myStylingTwo}> Hi, I'm Component One from Components Folder</h1>
    </>
    );
}
export default CompOne;