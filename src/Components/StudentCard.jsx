
import ProductCard from "./ProductCard";
//same component with destructuring
function StudentCard({name, course, city, productName, brand, price}){

    return (
        <div style={{
            border:"1px solid gray",
            padding:"10px",
            margin: "10px",
            borderRadius: "70px"
        }}>

            <h2>Name {name}</h2>
            <p>Course: {course}</p>
            <p>City: {city}</p>

            <ProductCard
            productName = {productName}
            brand = {brand}
            price = {price}
            />
        </div>
    );
}

export default StudentCard;