
import Navbar from "./Navbar";

function App(){
 
  const image_data=[{
    head:"Imagedemo",
    image:"../src/image1.jpg",
    caption:"This is my first image"

  }]
  return(
    <>
    <Navbar data={image_data}/>
    </>
  )
}
export default App;



