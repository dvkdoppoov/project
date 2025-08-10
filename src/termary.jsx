import React from "react";
function Ternary() {
    const isOnline = true;
    const isOfline = false;
    return(
        <div>
            <p>{isOnline ? "isonline":"isofline"} </p>    
            </div> 
    );
}
export default Ternary;