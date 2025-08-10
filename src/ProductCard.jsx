function ProductCard(props){
    return(
        <div>
    <h1>Name: {props.name} </h1>
    <img src={props.image} alt="" />
        </div>
    )
}


export default ProductCard