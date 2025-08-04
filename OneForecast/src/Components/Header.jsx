import { Link } from "react-router-dom";
import logo from "../assets/white-logo-300x110.png";

function Header() {
  return (
    <nav className="sticky top-0 z-50 p-4 h-36 bg-gradient-to-b from-black to-slate-500 text-stone-50 flex justify-between items-center">
      <img src={logo} alt="OneForecast Logo" className="h-30" />
      <ul className="flex gap-4 text-2xl">
        <li><Link to="/" className="hover:text-lime-400">Home</Link></li>
        <li><Link to="/services" className="hover:text-lime-400">Services</Link></li>
        <li><Link to="/aboutus" className="hover:text-lime-400">Our Team</Link></li>
        <li><Link to="/contactus" className="hover:text-lime-400">Contact Us</Link></li>
      </ul>
    </nav>
  );
}

export default Header;