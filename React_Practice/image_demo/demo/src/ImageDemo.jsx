const ImageDemo=(props)=>{
    const props_images= props.data;
    return(
        <>
      
            
            <section>
               {
                props_images.map((x)=>{
                    return(
                        <figure>
                            <h2>{x.head}</h2>
                            <img src={x.image} width="100%" height="250px"/>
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






















