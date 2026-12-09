import React from 'react';
import ReactDOM from 'react-dom/client';
let myStylingTwo={
    color:"magenta",
    backgroundColor:"gray"
}
function CompTwo(){
    return(
    <>
    <h1 style={myStylingTwo}> Hi, I'm Component Two from Components Folder</h1>
    </>
    );
}
export default CompTwo;