const ImageDemo=(props)=>{
    const props_data=props.data;
    return(
        <>
        <nav className="text-center">
            {
                props_data.map(function(x,id){
                    return(
                        <ul>
                     <li><a href="">Home{x.a}</a></li>
                     <li><a href="">About{x.b}</a></li>
                     <li><a href="">Contact{x.c}</a></li>
                     </ul>
                    )
                })
            }
        </nav>
        </>
    )
}
export default ImageDemo;