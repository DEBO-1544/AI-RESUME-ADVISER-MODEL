import { Link } from "react-router";
const Navbar = () => {
    return (
        <nav className="navbar">
         <Link to="/" className=" navlogo">
            <b className="  sm:text-2xl text-gradient"> RESUME-ADVICER</b>
         </Link>
         <Link to="/upload" className="primary-button w-fit">
                Upload Resume
            </Link>
         
        </nav>
    );  
}
export default Navbar;