// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const var1 =[
    {
      home:"Home",
      about:"About",
      location:"Location",
      contatc:"Contact"
    }
  ];

  return (
    <>
     <Navbar navbar ={var1}/>
    </>
  )
}

export default App
