import axios from "axios";
import { useState } from "react"

const MyComponent1=()=>{
    const[id,setId]=useState();
    const[name,setName]=useState();
    const[marks,setMarks]=useState();
    const[age,setAge]=useState();
    const[city,setCity]=useState();
    const[data1,setData]=useState([]);

    function function1(x){
        setId(x.target.value);
    }

    function function2(x) {
      setName(x.target.value);  
    }

    function function3(x) {
        setMarks(x.target.value);
    }
    function function4(x) {
        setAge(x.target.value);
    }
    function function5(x) {
        setCity(x.target.value);
    }
    function fetchData(){
        axios.get('https://668e6f4bbf9912d4c92e4c53.mockapi.io/student').then((response)=>{
            console.log(response.data);
            setData(response.data);
        })
    }
    function insertData(){
        axios.post('https://668e6f4bbf9912d4c92e4c53.mockapi.io/student',{id,name,marks,age,city}).then(()=>{
            console.log("Data inserted Successfully");
        })
    }
}