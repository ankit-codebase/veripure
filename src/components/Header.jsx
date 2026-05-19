import{ useState } from "react";
import{NavLink}from "react-router-dom";

function Header(){
    const [menuOpen, setMenuOpen] = useState(false);

    return(
        
        <header className="sticky top-0 z-50 bg-[#0F172A] text-white shadow-md ">
            <div className="flex items-center justify-between px-6 py-4">

            <h1 className="text-xl font-bold text-[#22c55E]">
                VeriPure
                </h1>

                <input type="search" 
                placeholder="Know what's inside your products..." 
                className="px-4 py-2 rounded-md bg-[#1E293B] text-white outline-none w-80"></input>

                <nav className="hidden md:flex gap-8 text-[#94A3B8]">
                <NavLink to="/" className="hover:text-white">Compare</NavLink>
                <NavLink to="/" className="hover:text-white">Cart</NavLink>
                <NavLink to="/" className="hover:text-white">About</NavLink>
                <NavLink to="/" className="hover:text-white">Sign In</NavLink>
                </nav>
            </div>
        </header>
      
    );
}
export default Header;