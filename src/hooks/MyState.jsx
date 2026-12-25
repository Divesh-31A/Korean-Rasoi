import React, { useEffect, useState } from 'react'
import { useRef } from "react";


export default function MyState() {
    const [city,setCity] = useState("Nerul")
    const [age,setAge] = useState(20)

    const handleUpdate = () =>{
        // setCity("Vashi")
        setAge(age + 1)
    }

    useEffect(()=>{
        console.log("useefect call....")
    },[age])
        
    const inputRef = useRef();
    function focusInput() {
        inputRef.current.focus();
    }

  return (
    <div>
        <h1>City : {city}</h1>
        <h1>Age : {age}</h1>
        <button onClick={handleUpdate}>click</button>
        <button onClick={()=>setCity("Vashi")}>Vashi</button>
        <button onClick={()=>setCity("Nerul")}>Nerul</button>
        <button onClick={()=>setCity("Panvel")}>Panvel</button>
        <button onClick={()=>setCity("Thane")}>Thane</button>

        <input ref={inputRef} />

      <button onClick={focusInput}>
        Focus
      </button>
    </div>
  )
}
