import React, { useState } from 'react';
import Login from './Componets/Login';
import Signup from './Componets/Signup';

const App = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      {isLogin ? (
        <Login onSwitch={() => setIsLogin(false)} />
      ) : (
        <Signup onSwitch={() => setIsLogin(true)} />
      )}
    </div>
  );
};

export default App;



/* 
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Otp from "./OtpNew.jsx";
import Hello from "./Hello.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Otp />} />
        <Route path="/hello" element={<Hello />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 */