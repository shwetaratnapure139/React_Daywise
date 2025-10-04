import { useEffect, useState } from "react";
import axios from "axios";

const Component1 = () =>{

    const[data,setData]=useState();

    useEffect(function(){
        axios.get(`https://jsonplaceholder.typicode.com/${data}`).then(function(response){
            console.log(response.data)
        })
    })

    return(
        <>
            <button type="button" onClick={()=>{setData("comments")}}>Comments</button>
            <button type="button" onClick={()=>{setData("albums")}}>Albums</button>
            <button type="button" onClick={()=>{setData("photos")}}>Photos</button>
            <button type="button" onClick={()=>{setData("todos")}}>ToDos</button>
        </>
    )
}
export default Component1;