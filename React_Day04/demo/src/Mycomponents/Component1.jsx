import {useState} from "react";
const Component1=()=>{
    const[myname,setMyname]=useState();
    const[data,setData]=useState(myname);
    function myform(x){
        setMyname(x.target.value);
    }
    function myform(x){
        setMyname(x.target.value);
    }
    function getData(){
        setData(myname);
    }
    return(
        <>
        <input type="text" placeholder="Enter Your name" onChange={myform}/>
        <button type="button" onClick={getData}>Submit</button>
  
        <h2>{data}</h2>
        </>
    )
}
export default Component1;