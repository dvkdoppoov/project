import { useNavigate } from "react-router-dom"

function About(){
    const navigate = useNavigate()
    return(
        <div>
            <h1>about me</h1>
          <button onClick={()=> navigate('/profile')}>profile</button>
        </div>
    )
}

export default About