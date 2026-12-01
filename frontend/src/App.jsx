import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Navbar from './components/common/Navbar/Navbar';
import Footer from './components/common/Footer/Footer';
import { useEffect, useState } from 'react';
import Home from './components/loggedOut/Home';
import Features from './components/loggedOut/Features';
import API from './components/loggedOut/API';
import Dashboard from './components/loggedIn/Dashboard';
import MyMedia from './components/loggedIn/MyMedia';
import Login from './components/credentials/Login';
import Signup from './components/credentials/Signup';
import OtpVerification from './components/credentials/OtpVerification';

function App() {

  const[isLoggedIn , setIsLoggedIn] = useState(false);
  const[activeLink , setActiveLink] = useState('');
  const[authModal , setAuthModal] = useState(null);

  const pages = {
    Home : <Home/>,
    Features : <Features/>,
    'API Docs' : <API/>,
    Dashboard : <Dashboard/>,
    "My Media" : <MyMedia/>
  }

  useEffect(()=>{
    setActiveLink(isLoggedIn === false ? 'Home' : 'Dashboard');
  },[isLoggedIn]);

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} activeLink={activeLink} setActiveLink={setActiveLink} setAuthModal={setAuthModal}/>
     
      <main className="main-content">
        {pages[activeLink]}
      </main>

      {authModal && (
        <div className="auth-overlay">
          <div className="auth-modal">

            {authModal === 'Login' && <Login setAuthModal={setAuthModal} setIsLoggedIn={setIsLoggedIn} onClose={() => setAuthModal(null)} />}
            {authModal === 'Signup' && <Signup setAuthModal={setAuthModal} onClose={() => setAuthModal(null)} />}
            {authModal === 'OTP' && <OtpVerification setAuthModal={setAuthModal} onClose={() => setAuthModal(null)} />}
          </div>
        </div>
      )}
      
      <Footer/>
    </div>
  );
}

export default App;