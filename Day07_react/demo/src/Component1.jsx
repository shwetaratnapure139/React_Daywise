import React, { useState } from "react";
import axios from "axios";
const Component1 = () =>{
    
    const[comment,setcomment]=useState([]);

    function function1(){
        const options={
            method:'get',
            url:'https://jsonplaceholder.typicode.com/comments'
        }

        axios(options).then((response)=>{
            // console.log(response.data);
            setcomment(response.data);
        })
    }
    // ***********step2 function create

    return(
        // step1
        <>
        <section className="container mt-3">
            <button type="button" className="btn btn-success" onClick={function1}>Click to fetch Data</button>

            <hr/>

            <table className="table table-bordered table-info table-striped table-hover mt-3">
                <thead>
                    <tr>
                        <th>postId</th>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Body</th>
                    </tr>
                </thead>
                {
                    comment.map((x)=>{
                        return(
                            <tbody>
                            <tr>
                                <td>{x.postId}</td>
                                <td>{x.id}</td>
                                <td>{x.name}</td>
                                <td>{x.email}</td>
                                <td>{x.body}</td>
                            </tr>  
                            </tbody>
                        )
                    })
                    // ******step3
                }
            </table>

        </section>
        </>
    )
}

export default Component1;
// *****step1