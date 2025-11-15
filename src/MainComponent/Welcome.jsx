import "./Welcome.css"
import { Link } from "react-router-dom"
const Welcome=()=>{
return(
    <div className="welcome">
        <section><h1>welcome to quiz app</h1>
        <Link to="quiz"><button>start quiz</button></Link></section>
    </div>
)
}
export default Welcome