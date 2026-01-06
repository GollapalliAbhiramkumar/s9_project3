import { Link } from "react-router-dom"
import "./styles.css"

function About(){
    return(
        <>
         <div className="head">
          <Link to="/main">Main</Link> 
        <Link to="/Home">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contactt</Link>
        <br></br>
        </div>
        <h1>This is About page</h1>
        
        </>
        
    )
}

export default About