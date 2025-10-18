import React, { useState } from "react";
import "./App.css"

function Theam (){
    const [color,setColor]=useState(false)
    return (
        <div style={{background:color?"white":"black"}}>
            <button onClick={()=>setColor(pev=>!pev)}className="btn btn-secondary">click me</button>
        </div>
    )

}
export default Theam