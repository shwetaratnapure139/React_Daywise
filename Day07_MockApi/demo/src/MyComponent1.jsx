import axios from "axios";
import { useState } from "react";
const MyComponent1 = () =>{

    const[id,setId]=useState();
    const[name,setName]=useState();
    const[marks,setMarks]=useState();
    const[age,setAge]=useState();
    const[city,setCity]=useState();

    const[data1,setData]=useState([]);

    function function1(x){
        setId(x.target.value);
    }

    function function2(x){
        setName(x.target.value)
    }

    function function3(x){
        setMarks(x.target.value)
    }

    function function4(x){
        setAge(x.target.value)
    }

    function function5(x){
        setCity(x.target.value)
    }

    function fetchData(){
        axios.get('https://668e6f4bbf9912d4c92e4c53.mockapi.io//component_data').then((response)=>{
            // console.log(response.data);
            setData(response.data);
        })
    }

    function insertData(){
        axios.post('https://668e6f4bbf9912d4c92e4c53.mockapi.io/component_data',{id,name,marks,age,city}).then(()=>{
            console.log("Data inserted Successfully");
        })
    }

    return(
        <>
            <section className="container mt-3">
                <div className="mt-2">
                    <input type="text" placeholder="Enter your Id" onChange={function1} className="form-control"/>
                </div>
                <div className="mt-2">
                    <input type="text" placeholder="Enter your Name" onChange={function2} className="form-control"/>
                </div>
                <div className="mt-2">
                    <input type="text" placeholder="Enter your Marks" onChange={function3} className="form-control"/>
                </div>
                <div className="mt-2">
                    <input type="text" placeholder="Enter your Age" onChange={function4} className="form-control"/>
                </div>
                <div className="mt-2">
                    <input type="text" placeholder="Enter your City" onChange={function5} className="form-control"/>
                </div>
                <div className="mt-2">
                    <button type="button" onClick={insertData} className="btn btn-primary me-2">Submit</button>
                    <button type="button" onClick={fetchData} className="btn btn-danger">Fetch Data</button>
                </div>

                <hr/>

                <table className="table table-bordered table-hover table-striped table-warning">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Marks</th>
                            <th>Age</th>
                            <th>City</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data1.map((x)=>{
                                return(
                                    <tr>
                                        <td>{x.id}</td>
                                        <td>{x.name}</td>
                                        <td>{x.marks}</td>
                                        <td>{x.age}</td>
                                        <td>{x.city}</td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </section>
        </>
    )
}

export default MyComponent1;