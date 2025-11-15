import "./Home.css"
import { Outlet,Link } from "react-router-dom"
const Home=()=>{
  return(
<div className="Home">
  <nav>
    <div><Link to=""><h1>Quiz</h1></Link></div>
  <div>
    <Link to="login"><button>Login</button></Link>
    <Link to="signup"><button>signup</button></Link>
  </div>
  </nav>
  <Outlet></Outlet>
  </div>
  )
}
export default Home