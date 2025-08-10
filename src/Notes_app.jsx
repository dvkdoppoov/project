import { useState } from "react"
import menu from "/menu.png"
import search from "/search.png"
import save from "/save.png"
import './App.css';

function Notes_app(){

   const[clicked,setclicked] = useState(false)
 
 return (<div>
    <div style={{
      display : 'flex',
      justifyContent: 'space-around',
      border:'50px'
    }}>
     <img src={menu} style={{width:'25px'}} alt="" />
     <p>home</p>
     <img src={search} style={{width:'25px'}} alt="" />
    </div>
    <div style={{
      width: '400px',
      height:'400px',
      border:'500px',
      backgroundColor:"white",
      

    }}>
 <div style={{
      display: 'flex',
      justifyContent:'space-between'

    }}>
     <h1> card number one</h1> <img src={save} style={{
      backgroundColor: clicked ? 'orange':'white',
      width:'40px',
      height :'40px'

      
     }}oneClick={()=> {
      setclicked(!clicked)
     }


     } alt="" />
     
    </div>
    <p>ldsksoko</p>
    </div>
    <div style={{
      width: '400px',
      height:'400px',
      border:'1px',
      backgroundColor:"gray",

    }}>
 <div style={{
      display: 'flex',
      justifyContent:'space-between'

    }}>
     <h1> card number one</h1> <img src={save} style={{
      backgroundColor: clicked ? 'orange':'white',
      width:'40px',
      height :'40px'

      
     }}oneClick={()=> {
      setclicked(!clicked)
     }


     } alt="" />
     
    </div>
    <p>ldsksoko</p>
    </div>
    
   <div style={{
      width: '400px',
      height:'400px',
      border:'1px',
      backgroundColor:"gray",

    }}>
 <div style={{
      display: 'flex',
      justifyContent:'space-between'

    }}>
     <h1> card number one</h1> 
     
     <img src={save} style={{
      backgroundColor: clicked ? 'orange':'white',
      width:'40px',
      height :'40px'

      
     }}oneClick={()=> {setclicked(!clicked)
     }} alt="" />
     
    </div>
    <p>skadokasdkapd</p>
    </div>
     <div style={{
      width: '400px',
      height:'400px',
      border:'1px',
      backgroundColor:"gray",

    }}>
 <div style={{
      display: 'flex',
      justifyContent:'space-between'

    }}>
     <h1> card number one</h1> 
     
     <img src={save} style={{
      backgroundColor: clicked ? 'orange':'white',
      width:'40px',
      height :'40px'

      
     }}oneClick={()=> {setclicked(!clicked)
     }} alt="" />
     
    </div>
    <p>skadokasdkapd</p>
    </div>
 
 <button className="add-btn" onClick={() => setIsEditing(true)}>＋</button>
 </div>)
}

export default Notes_app