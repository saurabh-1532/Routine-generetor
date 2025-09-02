import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menu,setMenu]=useState(false)
  
  return (
    <div className="header">
    <nav className="  text-2xl">
      <div className="logo"><img src="https://cdn-icons-png.flaticon.com/512/5999/5999414.png" alt="" /></div>
      <ul className="" style={{left:menu? "0":"-300px"}}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/generate">Generate</Link></li>
      </ul>
      <i className="ri-menu-line" onClick={()=>setMenu(!menu)}></i>
    </nav>
    </div>
    
  );
};

export default Navbar;
