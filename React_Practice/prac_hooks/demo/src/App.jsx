import { useState } from "react"
const Component1=()=>{
  const[myform,SetMyname]=useState();
  const[data,setData]=useState(myname);
  function myform(x){
    SetMyname(x.target.value);
  }
  function getData(){
    setData(myname);
  }
}
function App() {
 

  return (
    <>
     <input type="text" placeholder="Enter Your Name" onChange={myform}/> 
     <button type="button" onClick={getData}>Submit</button>
     <h2>{data}</h2>
    </>
  )
}

export default App
