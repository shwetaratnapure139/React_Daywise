// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

import ImageDemo from "./ImageDemo";

function App() {
  // const [count, setCount] = useState(0)

  const var1=["Shweta"];
  const image_demo=[{
    head:"Imagedemo",
    image:"./images/illustration/image1.jpg",
    caption:'This is my image taken using props'
  }]
  return (
    <>
    <ImageDemo data={image_demo}/>
    </>
  )
}

export default App
