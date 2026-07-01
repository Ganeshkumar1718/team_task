import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isVerified, setIsVerified] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage on initial load
    const storedUser = localStorage.getItem('user');
    const storedIsVerified = localStorage.getItem('isVerified');
    
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from local storage", e);
      }
    }
    
    if (storedIsVerified === 'true') {
      setIsVerified(true);
    }
    
    setLoading(false);
  }, []);

  const register = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('isVerified', 'false');
    setUser(userData);
    setIsVerified(false);
    
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem('otp', otp);
    
    // In a real app, this would be sent via email/SMS
    console.log(`[Development Only] Generated OTP: ${otp}`);
    return otp;
  };

  const verifyOTP = (inputOtp) => {
    const storedOtp = localStorage.getItem('otp');
    if (inputOtp === storedOtp) {
      localStorage.setItem('isVerified', 'true');
      setIsVerified(true);
      return true;
    }
    return false;
  };
  
  const generateNewOTP = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem('otp', otp);
    console.log(`[Development Only] Generated New OTP: ${otp}`);
    return otp;
  }

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isVerified');
    localStorage.removeItem('otp');
    setUser(null);
    setIsVerified(false);
  };

  return (
    <AuthContext.Provider value={{ user, isVerified, loading, register, verifyOTP, generateNewOTP, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
