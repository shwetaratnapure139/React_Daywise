import ImageDemo from "./ImageDemo";

function App() {

  const var1=["Shweta"];
  const image_data=[{
    head:"Imagedemo",
    image:"../illustration/sun.jpg",
   caption:"This is my image taken using props"
  }]


  return (
    <>
<ImageDemo data={image_data}/>
    </>
  )
  }

export default App
