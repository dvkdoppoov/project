import { use, useEffect, useState } from "react"
import "./App.css";
import axios from 'axios'
function Bookingpage(){
    const [res,setRes]= useState('')
    const [footballteam,setfootballteam] = useState ('')
    const [name,setName]=useState ('')
    const [seats,setseats]=useState ('')
    const [ day,setday]= useState ('')
    const [creditcard,setcreditcard]= useState ('')

    function send(){

axios.post('https://687c8227918b6422432e68c8.mockapi.io/api/v1/book', {
   footballteam:footballteam,
   name:name,
   seats:seats,
   day:day,
   creditcard:creditcard
    
})
.then((response)=>setRes("Тапсырыс жіберілді, тапсырыс номері " + response.data.id) )
}
useEffect(()=>{
    alert('Бронь қойылды')
}, [res])

    return(
        <div className="box">

                   <p>footballteam</p>
      <input type="text" onChange={(e)=> setfootballteam(e.target.value)} placeholder="football team"/>
      <p>name</p>
      <input type="text" onChange={(e) => setName(e.target.value)} placeholder="name"/>
      <p>seats</p>
      <input type="number"onChange={(e)=> setseats(e.target.value)}  placeholder="seats"/>
      <p>day</p>
      <input type="number" onChange={(e)=> setday(e.target.value)} placeholder="day"/>
      <p>creditcard</p>
      <input type="text" onChange={(e) => setcreditcard(e.target.value)} placeholder="creditcard"/>

      <button onClick={send}>send</button>
           
            
        </div>
    )
}

export default Bookingpage