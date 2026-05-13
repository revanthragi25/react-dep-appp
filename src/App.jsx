import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function App() {
  let [myData,setData]=useState([]);
  useEffect( ()=>{
   axios
   .get("https://react-dep-appp.onrender.com/products")
   .then ((res)=>{
    // console.log(data);
    setData(res.data);
   })
  }

  )
  return (
    <div>
      <h1>Lets learn deployement</h1>
      {
   myData.map((cv)=>{
    return  <div>
      <h1>name:{cv.title}</h1>
      </div>
    
   })
      }
    </div>
  )
}   
