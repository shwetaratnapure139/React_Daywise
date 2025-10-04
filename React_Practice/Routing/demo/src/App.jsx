import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navigation from "./Navigation"
import Home from "./Home"
import About from "./About"
import Courses from "./Courses"
import Contact from "./Contact"



function App() {
 const image_data=[{
  head:"This is heading",
  chicago:"public/chicago.jpg",
 
 }]

const image_data2=[
  {

  image1:"public/image1.jpg"
}
]



  return (
    <>
      <BrowserRouter>
      <Navigation/>
      <Routes>
    <Route path="/" element={<Home temp={image_data}/>}/>
       <Route path="/About" element={<About item={image_data2}/>}/>
       <Route path="/Courses" element={<Courses/>}/>
       <Route path="/Contact" element={<Contact/>}/> 
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
