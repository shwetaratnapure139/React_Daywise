import ImageDemo from "./ImageDemo"

function App(){
let user=[{
  head:"This is my image1",
  image:"../src/images/illustration/1.jpg",
  caption:"This is my image taken using props"
}]

return (
    <>



<ImageDemo data={user}/>
   
    </>
  )
}


export default App
