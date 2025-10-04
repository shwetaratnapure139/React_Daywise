import { useState } from "react";
const Component1=()=>{
const[myname,setMyname]=useState();
function myform(x){
    setMyname(x.target.value);
}

return(
    <>
    <input type="text" placeholder="Enter Your Name" onClick={myform}/>
    <h2>{myname}</h2>
    </>
)
}
export default Component1;