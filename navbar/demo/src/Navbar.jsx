const Navbar=(props)=>{
    const prop_navbar =props.navbar;
    return(
        <>
        <section className="List">
            {
                props_navbar.map(function(y){
                    return(
                        <ul className="nav">
                            <li><a href="">{y.home}</a></li>
                            <li><a href="">{y.about}</a></li>
                            <li><a href="">{y.location}</a></li>
                            <li><a href="">{y.contact}</a></li>
                            
                        </ul>
                    )
                })
            }
        </section>
        </>
    )
}

export default Navbar;