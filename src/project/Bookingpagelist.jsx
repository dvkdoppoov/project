import React, {  useEffect } from "react";
import { useState } from "react";
import axios from 'axios'
import "./App.css";

function Bookingpage_list(){
    const[data, setData] =  useState([])
    axios.get('https://687c8227918b6422432e68c8.mockapi.io/api/v1/book')
    .then(response=> setData(response.data))
    return(
   

        <div>
            {data.map(d=>{
                return(
              <div key={d.id} className="man">
                <p>{d.footballteam}</p>
                <p>{d.name}</p>
                <p>{d.seats}</p>
                <p>{d.day}</p>
                <p>{d.creditcard}</p>
            </div>
                )
            })}
          
        </div>
    )
}

export default Bookingpage_list