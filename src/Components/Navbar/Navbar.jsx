 import { useContext, useState } from "react"
import "./Navbar.css"
import { Link } from "react-router-dom"
import { StoreContext } from "../../context/StoreContext"
 
export default function Navbar({setShowLogin}){
    const [menu,setMenu] = useState("Home")

    const {getTotalCartAmount} = useContext(StoreContext)
    return (
        <div className="navbar">
       <Link to='/a'><img src="/src/assets/images/logo.png" alt="Logo" className="logo"/></Link>
        <ul className="navbar-menu">
            <Link to='/' onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""} >Home</Link>
             <a href="#explore-menu" onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</a>
              <a href="#app-download" onClick={()=>setMenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Moblie-app</a>
               <a href="#footer" onClick={()=>setMenu("Contact-us")} className={menu==="Contact-us"?"active":""}>Contact Us</a>
        </ul>
        <div className="navbar-right">
            <img src="/src/assets/images/search_icon.png" alt=""/>
            <div className="navbar-search-icon">
               <Link to='/cart'><img src="/src/assets/images/basket_icon.png"/></Link>
                <div className={getTotalCartAmount()===0?"":"dot"}></div>
            </div>
            <button onClick={()=>setShowLogin(true)}>Sign In</button>
        </div>
        </div>
    )
}