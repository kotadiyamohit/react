import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import '../index.css';

const Signup = ({ onSwitch }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    //alert(`Account Created! Welcome ${name}`);
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p className="subtitle">Sign up to get started</p>

        <div className="input-group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required/>
        </div>

        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-wrapper">
            <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)} >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button type="submit" className="login-btn">Sign Up</button>

        <p className="toggle-text">
          Already have an account? <span onClick={onSwitch}>Login</span>
        </p>
      </form>
    </div>
  );
};

export default Signup;