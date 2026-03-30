
import { NavLink } from "react-router";

const NavBar=()=>{
   return (
    <nav>
        <ul>
            <li><NavLink to="/Home">Home</NavLink></li>
            <li><NavLink to="/ContactUs">ContactUs</NavLink></li>
            <li><NavLink to="/SignUp">SignUp</NavLink></li>
            
        </ul>
    </nav>
  )
}

export default NavBar