import React from "react";
import ReactDom from "react-dom/client";
let myStylingOne={
    color:"red",
    backgroundColor:"gray"
}
class CompOne extends React.Component{
    render(){
        return(
            <>
            <h1 style={myStylingOne}>Hi, I'm Component One</h1>
            </>
        );
    }
}
export default CompOne;