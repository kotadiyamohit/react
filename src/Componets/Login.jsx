import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
//import '../index.css';

const Login = ({ onSwitch }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    //alert(`Login Successful! Welcome ${email}`);
    setEmail('');
    setPassword('');
  };

  return (
    <div className="login-container">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p className="subtitle">Please enter your details to login</p>

        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-wrapper">
            <input type={showPassword ? 'text' : 'password'} 
            placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)} >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <div className="input-group"> 
          <label>confind password</label>
          <div className='password-wrapper'>
            <input type={showPassword ? 'text' :'password'} placeholder='Enter your copassword' value={password} onChange={(e) => setPassword(e.target.value)} required/>
            <button type='button' className='eye-btn' onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18}/>}
            </button>
            

          </div>
        </div>

        <button type="submit" className="login-btn">Login</button>

        <p className="toggle-text">
          Don't have an account? <span onClick={onSwitch}>Sign Up</span>
        </p>
      </form>
    </div>
  );
};

export default Login;