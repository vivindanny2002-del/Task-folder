import React from 'react'
import { useState } from 'react'

function Teas() {
    const [color ,setColor]=useState("RED");



  return (
    <div>
        <h1>{color}</h1>
        <button onClick={()=>setColor("blue")}>blue</button>
      
    </div>
  )
}

export default Teas
