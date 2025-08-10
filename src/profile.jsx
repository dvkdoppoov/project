import { useNavigate } from "react-router-dom"

function Profile(){
    const navigate = useNavigate()
    return(
        <div>
            <h1>i am 11 years old</h1>
          <button onClick={()=> navigate('/projects')}>projects</button>
        </div>
    )
}

export default Profile