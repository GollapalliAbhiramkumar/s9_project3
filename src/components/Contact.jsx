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
        <h1>This is Contact page</h1>
        <ol>
            <li>ID:2500030423</li>
            <li>Name:G.Abhiram kumar</li>
        </ol>
        
        </>
        
    )
}

export default About