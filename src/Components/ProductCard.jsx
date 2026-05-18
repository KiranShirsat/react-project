
function ProductCard({productName, brand, price}) {

    return (
    <div style={
        {
            border:"1px solid gray",
            padding: "10px",
            margin: "10px",
            borderRadius: "80px"
        }
    }>
        <h2>Product {productName} </h2>
        <p>Brand: {brand}</p>
        <p>Price: {price}</p>
    </div>
    )
}

export default ProductCard;