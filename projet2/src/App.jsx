import { useState, useEffect } from 'react' // أضفنا useEffect
import video3 from './assets/video3.mp4'
import './App.css'
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Shop from './Shop'
import SignUp from './SignUp';
import Man from './Man';
import Maner from './Maner';

function App() {
  // 1. تعريف حالة المستخدم
  const [user, setUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  // 2. الكود الذي يفحص المتصفح عند التحميل (يمنع اختفاء الاسم عند التنقل)
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 3. دالة تُنفذ عند نجاح تسجيل الدخول
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setShowSignUp(false); // إغلاق النافذة
  };

  // 4. دالة تسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path='/' element={
          <div className='main-container'>
            <header className='navbar'>
              <div className='logo'>𑣲𝑨BF Originals</div>
              
              {/* عرض اسم المستخدم إذا كان مسجلاً، أو زر التسجيل */}
              <div className='user-actions'>
                {user ? (
                  <div className="user-profile">
                    <span style={{color: 'white', marginRight: '10px'}}>hello {user.username}</span>
                    <button onClick={handleLogout} className="logout-btn">log out</button>
                  </div>
                ) : (
                  null
                )}
              </div>

              <h1 className='word'>Beyond the Surface</h1>
            </header>

            <video src={video3} autoPlay loop muted className='background-video'></video>
            
            <div className='hero-container'>
              <h1 className='Welcome'>Your journey starts with us</h1>
              <button className='cta-button'><Link to="/shop">Explore now</Link></button>
            </div>

            {/* إظهار نافذة التسجيل فقط إذا كانت الحالة true */}
            {showSignUp && (
              <SignUp 
                onsuccess={handleLoginSuccess} 
                onclose={() => setShowSignUp(false)} 
              />
            )}
          </div>
        }></Route>

        <Route path='/shop' element={<Shop user={user} />} />
        <Route path='/man' element={<Man user={user} />} />
        <Route path='/maner' element={<Maner user={user} />} />
      </Routes>
    </Router>
  )
}

export default App;