const About=(props)=>{
const content=props.item;
return(
   <>
   <section className="text-center w-75 ax-auto">
    <h2>This my Home page</h2>
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas facere laboriosam dignissimos nam, nihil autem! Possimus modi ut quasi sunt, hic ab dolorum suscipit corrupti nam cumque voluptas praesentium nobis.</p>
    {
             content.map((x)=>{
                return(
                    <>
                    <img src={x.image1} width="300px" height="300px" />
                    </>
                )
             })
    }

   </section>
   </>
)
}
export default About;