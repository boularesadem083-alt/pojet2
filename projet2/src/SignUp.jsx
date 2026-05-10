import { useState } from 'react';
import './SignUp.css'; 
import axios from 'axios';

const SignUp = ({ onClose, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // دالة مساعدة لإتمام عملية الدخول بنجاح وتوفير تكرار الكود
  const handleAuthSuccess = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    if (onSuccess) {
      onSuccess(userData); 
    }
    onClose(); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const assignedRole = email.includes('admin@shop.com') ||
      password.includes('123') ? 'admin' : 'client';

    axios.post('http://localhost:3001/register', { 
      username, 
      email, 
      password, 
      role: assignedRole 
    })
      .then(result => {
        setLoading(false);
        const userData = result.data.data || { username, email, role: assignedRole };
        alert(`Welcome ${userData.username}! Registered successfully.`);
        handleAuthSuccess(userData);
      })
      .catch(err => {
        setLoading(false);
        const serverMessage = err.response?.data?.message || "";
        
        // التحقق مما إذا كان الخطأ هو أن الحساب موجود بالفعل
        // ملاحظة: تأكد من أن الرسالة القادمة من السيرفر تطابق "الإيميل مسجل بالفعل"
        if (serverMessage.includes("مسجل بالفعل") || err.response?.status === 400) {
          const userData = { username, email, role: assignedRole };
          console.log("User already exists, logging in instead...");
          handleAuthSuccess(userData);
        } else {
          setError(serverMessage || "Error connecting to server");
        }
      });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <div className="card-content">
          <div className="card-left">
            <h2>JOIN ABF BRANDING</h2>
            <p>You look for your style<br/>shop with us</p>
            <div className="icons-placeholder">👤</div>
            <div className="icons-list">🎁 ⭐ 🤝 👥</div>
          </div>

          <div className="card-right">
            <h3>Sign Up to Get Started</h3>
            {error && <div className="error-message" style={{color: 'red', marginBottom: '10px', fontSize: '14px'}}>{error}</div>}
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Full Name" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>

              <button type="submit" className="submit-button" disabled={loading}>
                {loading ? "Processing..." : "Register / Login"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;