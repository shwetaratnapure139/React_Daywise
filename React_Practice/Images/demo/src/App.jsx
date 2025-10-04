import Imagedemo from "./Imagedemo"

function App() {
const var1=["Shwets"];
const image_data=[{
  head:"ImageDemo",
  image:"./src/image/i1.jpg",
  caption:"This is image taken using props"
}]
  



  return (<>
     <Imagedemo data={image_data}/>
    </>
  )
}

export default App
