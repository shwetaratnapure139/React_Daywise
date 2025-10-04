const Home=(props)=>{
const data=props.temp;
return(
    <>
    <section>
        {
            data.map((x)=>{
                return(
                    <div>
                    <img src={x.chicago} />
                    <h1>{x.head}</h1>
                    </div>
                )
            })
        }
    </section>
    </>
)
}
export default Home;