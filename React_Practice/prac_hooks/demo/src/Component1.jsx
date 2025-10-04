const Component1=()=>{
    const[myname,SetMyname]=usestate();
    function myform(x){
        SetMyname(x.target.value);
    }
    return(
        <>
        <input type="text" placeholder="Enter Your Name" onChange={myform} />
        <h2>{myform}</h2>
        </>
    )
}
export default Component1;
