import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import StudentCard from './Components/StudentCard'
import ProductCard from './Components/ProductCard'


function App() {
const [count, setCount] = useState(0)

const Students = [
  {
    name : "Kiran",
    course : "Java FullStack",
    city : "Nashik",
    productName : "S20 ULTRA",
    brand : "Samsung",
    price : "85000 Rs"
  },
  {
    name : "Shital",
    course : "Java Backend",
    city : "Kirtangali",
    productName : "Iphone",
    brand : "Apple",
    price : "95000 Rs"
  }
]

// function handleClick (){
//   alert("Button clicked");
// }

  return (
    <div>
      <Header/>

      {/* <StudentCard 
      name="Kiran" 
      course= "Java FullStack" 
      city="Nashik" 
      productName= "S20 ULTRA"
      brand = "Samsung"
      price= "85000 Rs"
      />

      <StudentCard
      name= "Rahul"
      course = "Senior role"
      city = "Sinnar"
      productName= "Nord 2"
      brand = "Oneplus"
      price= "35000 Rs"
      /> */}

     {/* instead of writing each element/student manually, we can create Students array
     and then can use map() from javascript to create components */}

      {Students.map(stud => (
          <StudentCard
            name= {stud.name}
            course = {stud.course}
            city = {stud.city}
            productName={stud.productName}
            brand={stud.brand}
            price={stud.price}
          />))
      }


      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        {/* ButtonName */}
        Increment
      </button>

       <Footer/>
    </div>
  )



}

export default App
