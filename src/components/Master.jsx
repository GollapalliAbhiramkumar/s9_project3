import { Link } from "react-router-dom"
import "./styles.css"

function Master(){
    return(
        <>
        <div className="head">
        <Link to="/main">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <br></br>
        
        </div>
        <h1>This is the main page u know!!!!</h1>        
        </>
    )
}

export default Master