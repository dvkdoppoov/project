import React, { use, useEffect, useState } from "react";
import axios from "axios";
import './App.css'

function Flightform () {

const[res, setRes] = useState('')
const [to,setto] = useState ('')
const [from,setfrom] = useState ('')
const [time,settime] = useState ('')
const [price,setprice] = useState ('')
const [ seats,setseats] = useState ('')
const [airline,setairline] = useState ('')

function send(){

axios.post('https://6868b6ccd5933161d70c3ea1.mockapi.io/api/v1/:endpoint', {
  to:to ,
  from:from,
  time:time,
  price:price,
  seats:seats,
  airline,airline,

  
})
.then((response)=>setRes("Тапсырыс жіберілді, тапсырыс номері " + response.data.id) )
}
    return(
        <div className="box">
          <button className="fj">Flightform</button>
          <button className="uj">flightList</button>

            <p className="jjj"></p>
            <p></p>
      <input type="text" onChange={(e)=> setto (e.target.value)} placeholder="to"/>
      <p></p>
      <input type="text" onChange={(e) =>setfrom (e.target.value)} placeholder="from"/>
      <p></p>
      <input type="text"onChange={(e)=>settime (e.target.value)}  placeholder="time"/>
      <p></p>
      <input type="text" onChange={(e)=>setprice (e.target.value)} placeholder="price"/>
      <p></p>
      <input type="text" onChange={(e) =>setseats (e.target.value)} placeholder="seats"/>
      <p></p>
      <input type="text" onChange={(e)=>setairline (e.target.value)} placeholder="airline"/>
      <button onClick={send}>send</button>
        </div>
    )
    
}


export default fligtform