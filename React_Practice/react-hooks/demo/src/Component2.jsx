import { useState } from "react";
const Component2=()=>{
const[myname,setMyname]=useState();
function myform(x){
    setMyname(x.target.value);
}


return(
    <>
    <input type="text" placeholder="Enter Your Name" onChange={myform} />
    </>
)
}
export default Component2;