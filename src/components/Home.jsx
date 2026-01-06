import { Link } from "react-router-dom"
import "./styles.css"

function Home(){


    return(
        <>
        <div className="head">
          <Link to="/main">Main</Link> 
        <Link to="/Home">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <br></br>
        </div>
      <h1>This is home page</h1>
      
        
        </>
    )
}

export default Home