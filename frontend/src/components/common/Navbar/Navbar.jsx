import "./Navbar.css";
import logo from "../../../assets/Logo.png";
import { CircleUserRound, Menu } from "lucide-react";
import { authenticatedNBL , unauthenticatedNBL } from "../../../data/NavbarData/NavbarLinks";

function GetINBtns({setAuthModal}){
  return(
    <div className="auth-buttons">
      <button className="signup-btn" onClick={()=>setAuthModal("Signup")}>SignUp</button>
      <button className="login-btn" onClick={()=>setAuthModal("Login")}>Login</button>
    </div>
  )
}

function Navbar({isLoggedIn , activeLink , setActiveLink , currentUser , setAuthModal}) {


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
         
         {isLoggedIn === false
          ? <GetINBtns setAuthModal={setAuthModal} />
          : (
            <button type="button" className="navbar-user-avatar" onClick={() => setAuthModal('Profile')} aria-label="Open profile">
              {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
            </button>
          )
        }
      
      </div>
    </nav>
  );
}

export default Navbar;