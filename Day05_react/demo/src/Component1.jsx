import { useState } from "react";
const Component1=(props)=>{
    const[name,setName]=useState();
    const[marks,setMarks]=useState();
    function function1(x) {
        setName(x.target.value);
    }
    function function1(x) {
        setMarks.apply(x.target.value);
    }
    function function3() {
        props.user(name,marks);
    }
    return(
        <>
        <section className="container mt-3">
            <div>
                <input type="text" placeholder="Enter your name" onChange={function2} className="form-control"/>
            </div> 
            <button type="button" onClick={function3} className="btn btn-success">Submit</button>

        </section>
        </>
    )
}
export default Component1;