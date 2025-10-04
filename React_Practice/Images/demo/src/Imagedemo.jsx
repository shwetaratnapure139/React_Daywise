const ImageDemo=(props)=>{
    const data=props.data

    return(
        <>
        <section>
            {
                data.map(function(x,id){
                    return(
                       <figure>
                        <h2></h2>
                       </figure>
                    )
                })
            }
        </section>
        </>
    )
}