import "./Navbar.css";
import logo from "../../../assets/Logo2.png";
import { CircleUserRound, Menu } from "lucide-react";
import { authenticatedNBL , unauthenticatedNBL } from "../../../data/NavbarData/NavbarLinks";

function GetINBtns({setAuthModal}){
  console.log(setAuthModal);
  return(
    <div className="auth-buttons">
      <button className="signup-btn" onClick={()=>setAuthModal("Signup")}>SignUp</button>
      <button className="login-btn" onClick={()=>setAuthModal("Login")}>Login</button>
    </div>
  )
}

function Navbar({isLoggedIn , activeLink , setActiveLink , authModal , setAuthModal}) {


  return (
    <nav className="navbar-container">
      <div className="container-fluid navbar-inner">

         <button className="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#navbarMenu" aria-controls="navbarMenu">
          <Menu size={24} className="menu-icon" color="#dc3545" />
         </button>
         <a href="#" className="navbar-brand ms-2">
          <img src={logo} alt="Logo" />
         </a>

         {/* Desktop Navigation */}
          <div className="navbar-nav-container d-none d-lg-flex">
            {
              (isLoggedIn === false ? unauthenticatedNBL : authenticatedNBL).map((crr)=>{
                return(
                    <a key={crr.id} onClick={()=>{
                      setActiveLink(crr.name)
                    }}
                    className={activeLink === crr.name ? 'active' : ' '} href="#">{crr.name}</a>
                  )
              })
            }
          </div>

          {/* Mobile Offcanvas */}
          <div className="offcanvas offcanvas-start" tabIndex="-1" id="navbarMenu" aria-labelledby="navbarMenuLabel">
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="navbarMenuLabel">Menu</h5>
              <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
            </div>
            <div className="offcanvas-body">
              <div className="navbar-nav-container">
                {
              (isLoggedIn === false ? unauthenticatedNBL : authenticatedNBL).map((crr)=>{
                return(
                    <a key={crr.id} onClick={()=>{
                      setActiveLink(crr.name)
                    }}
                    className={activeLink === crr.name ? 'active' : ''} href="#">{crr.name}</a>
                  )
                })
              }
              </div>
            </div>
          </div>
         
         {isLoggedIn === false ? <GetINBtns setAuthModal={setAuthModal}/> : <CircleUserRound size={28} color="#dc3545" strokeWidth={1.8} />}
      
      </div>
    </nav>
  );
}

export default Navbar;