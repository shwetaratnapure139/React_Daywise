import ImageDemo from "./ImageDemo"


function App(){
const image_data=[{
  head:"This is my first image",
  image:"./src/images/illustration/bg.jpg",
 caption:"This is my image taken using props"
}]
   
  return (
    <>
<ImageDemo data={image_data}/>
    </>
  )
  }
  
export default App
