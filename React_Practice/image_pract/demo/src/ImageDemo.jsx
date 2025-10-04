const ImageDemo=(props)=>{
   const props_data=props.data;
      return(
        <>
        <section>
            {
                props_data.map(function(x) {
                    return(
                        <figure>
                            <h2>{x.head}</h2>
                            <img src={x.image} width="300px" height="250px" />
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