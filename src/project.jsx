import { useNavigate } from "react-router-dom"

function Projects(){
    const navigate = useNavigate()
    return(
        <div>
            <h1>projects is mine!!</h1>
          <button onClick={()=> navigate('/about')}>about</button>
        </div>
    )
}

export default Projects