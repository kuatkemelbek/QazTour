function Productcard(props) {
    return (
         <div className="product">
            <img src= {props.image} alt="product" whidth ="100" />
            <h2>{props.name}</h2>
            <p>Бағасы:{props.price}₸</p>
        </div>
        )
        
    
}
export default Product