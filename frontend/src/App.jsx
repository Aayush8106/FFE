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
import { verifyOtp  } from './services/authApi';
import UserProfile from './components/loggedIn/UserProfile';
import { getCurrentUser , logoutUser } from './services/authApi';

function App() {

  const[isLoggedIn , setIsLoggedIn] = useState(false);
  const[isAuthLoading, setIsAuthLoading] = useState(true);
  const[currentUser, setCurrentUser] = useState(null);
  const[activeLink , setActiveLink] = useState('');
  const[authModal , setAuthModal] = useState(null);
  const[pendingSignupData, setPendingSignupData] = useState(null);

  const handleOtpSubmit = async (enteredOtp) => {
    const result = await verifyOtp(pendingSignupData , enteredOtp);
    if(result.success){
      setCurrentUser(result.user);
      setIsLoggedIn(true);
      setAuthModal(null);
      setPendingSignupData(null);
    }
  }

  useEffect(()=>{
    setActiveLink(isLoggedIn === false ? 'Home' : 'Dashboard');
  },[isLoggedIn]);

  useEffect(() => {
  const restoreSession = async () => {
    try {
      const result = await getCurrentUser();

      if (result.success) {
        setCurrentUser(result.user);
        setIsLoggedIn(true);
      }
    }catch {
      setCurrentUser(null);
      setIsLoggedIn(false);
    } finally {
      setIsAuthLoading(false);
    }
  };

  restoreSession();
  }, []);

  const handleLogout = async () => {
    try {
      const result = await logoutUser();

      if (result.success) {
        setAuthModal(null);
        setCurrentUser(null);
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error(error.response?.data?.message || 'Logout failed');
    }
  };

   const pages = {
    Home : <Home/>,
    Features : <Features/>,
    'API Docs' : <API/>,
    Dashboard : <Dashboard/>,
    "My Media" : <MyMedia/>
  }

  if (isAuthLoading) {
    return(
        <div className="auth-loading-screen">
          <span className="auth-loading-spinner"></span>
          <p>Loading your account...</p>
        </div>
    )
  }

  return (
    <div>
      <Navbar isLoggedIn={isLoggedIn} currentUser={currentUser} activeLink={activeLink} setActiveLink={setActiveLink} setAuthModal={setAuthModal}/>
     
      <main className="main-content">
        {pages[activeLink]}
      </main>

      {authModal && (
        <div className="auth-overlay">
          <div className={authModal === 'Profile' ? 'auth-modal profile-auth-modal' : 'auth-modal'}>

            {authModal === 'Login' && <Login setAuthModal={setAuthModal} setIsLoggedIn={setIsLoggedIn} onClose={() => setAuthModal(null)} setCurrentUser={setCurrentUser}/>}
            {authModal === 'Signup' && <Signup setAuthModal={setAuthModal} setPendingSignupData={setPendingSignupData}  onClose={() => setAuthModal(null)} />}
            {authModal === 'OTP' && <OtpVerification setAuthModal={setAuthModal} onSubmit={handleOtpSubmit} onClose={() => setAuthModal(null)} />}
            {authModal === 'Profile' && <UserProfile user={currentUser} storageUsed={0} storageLimit={1024 * 1024 * 1024} imageCount={24} videoCount={8} onLogout={handleLogout} onClose={() => setAuthModal(null)} />}
          </div>
        </div>
      )}
      
      <Footer/>

    </div>
  );
}

export default App;