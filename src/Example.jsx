 
function Example(props){
    return(
        <div className="box">
            <h1> name: {props.name}</h1>
            <p> {props.image}</p>
            <p>city: {props.city}</p>
        </div>
    )
}
export default Example