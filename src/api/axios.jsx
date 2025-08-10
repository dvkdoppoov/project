import React, { use, useEffect, useState } from "react";
import axios from "axios";
import './axios.css'

function Axios () {

const[res, setRes] = useState('')
const[name, setName ]  = useState('')
const[email,setemail] = useState('')
const[username,setusername] = useState('')
const[phone,setphone] = useState('')
const[password,setpassword] = useState('')
const[confirm_password,setconfirm_password] = useState('')
function send(){

axios.post('https://68578fdb21f5d3463e557ff2.mockapi.io/api/1/users', {
    name: name,
    email:email,
    username:username,
    phone:phone,
    password:password,
    confirm_password:confirm_password
})
.then((response)=>setRes("Тапсырыс жіберілді, тапсырыс номері " + response.data.id) )
}
    return(
        <div className="box">
            <p className="jjj">register new user</p>
            <p>name</p>
      <input type="text" onChange={(e)=> setName(e.target.value)} placeholder="name"/>
      <p>email</p>
      <input type="text" onChange={(e) => setemail(e.target.value)} placeholder="email"/>
      <p>username</p>
      <input type="text"onChange={(e)=> setusername(e.target.value)}  placeholder="username"/>
      <p>phone</p>
      <input type="text" onChange={(e)=> setphone(e.target.value)} placeholder="phone"/>
      <p>password</p>
      <input type="text" onChange={(e) => setpassword(e.target.value)} placeholder="password"/>
      <p>confirm_password</p>
      <input type="text" onChange={(e)=> setconfirm_password(e.target.value)} placeholder="confirm_password"/>
      <button onClick={send}>send</button>
        </div>
    )
    
}


export default Axios