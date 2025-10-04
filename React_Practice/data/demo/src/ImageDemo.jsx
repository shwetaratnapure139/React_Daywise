const ImageDemo =(props)=>{
    const props_data=props.data;
    return(
     <>
     <section>
        {
            props_data.map(function(x){
                return(
                   <figure>
                      <h1>{x.head}</h1>
                      <img src={x.image} width="100%" height="500px" />
                      <figcaption>
                        {x.caption}
                      </figcaption>
                   </figure>

                )
            })
        }
     </section>
     </>
      
    )
}
export default ImageDemo;