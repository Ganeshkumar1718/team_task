import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import OTPInput from '../components/OTPInput';
import { ShieldCheck, ArrowsClockwise } from 'phosphor-react';

const VerifyOTP = () => {
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [isResending, setIsResending] = useState(false);
  const [showDevPopup, setShowDevPopup] = useState(true);
  
  const { user, verifyOTP, generateNewOTP, isVerified } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // If no user is registered, send them back
    if (!user) {
      navigate('/register');
    }
    if (isVerified) {
      navigate('/home');
    }
  }, [user, isVerified, navigate]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleOTPComplete = (otp) => {
    const isValid = verifyOTP(otp);
    if (isValid) {
      navigate('/home');
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const handleResend = () => {
    setIsResending(true);
    generateNewOTP();
    setError('');
    
    // Simulate network delay
    setTimeout(() => {
      setTimeLeft(120);
      setIsResending(false);
      setShowDevPopup(true);
    }, 1000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Dev Popup */}
      {showDevPopup && (
        <div className="absolute top-4 right-4 bg-green-500/20 border border-green-500/50 text-green-400 p-4 rounded-lg shadow-lg z-50 animate-bounce">
          <p className="font-bold mb-1">Development Mode</p>
          <p className="text-sm">OTP Generated Successfully!</p>
          <p className="font-mono text-lg mt-2">Code: {localStorage.getItem('otp')}</p>
          <button 
            onClick={() => setShowDevPopup(false)}
            className="text-xs underline mt-2 hover:text-green-300"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Background decorations */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md z-10">
        <div className="glass rounded-2xl p-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
              <ShieldCheck size={32} className="text-primary" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-white text-center mb-2">Verify Your Email</h2>
          <p className="text-gray-400 text-center mb-8 text-sm">
            We've sent a 6-digit code to <br/>
            <span className="font-semibold text-white">{user.email}</span>
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm text-center mb-6 animate-pulse">
              {error}
            </div>
          )}

          <div className="mb-8">
            <OTPInput length={6} onComplete={handleOTPComplete} />
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="text-sm font-medium text-gray-400">
              {timeLeft > 0 ? (
                <span>Code expires in <span className="text-primary">{formatTime(timeLeft)}</span></span>
              ) : (
                <span className="text-red-400">Code expired</span>
              )}
            </div>

            <button
              onClick={handleResend}
              disabled={timeLeft > 0 || isResending}
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                timeLeft > 0 
                  ? 'text-gray-600 cursor-not-allowed' 
                  : 'text-primary hover:text-yellow-400'
              }`}
            >
              <ArrowsClockwise size={16} className={isResending ? 'animate-spin' : ''} />
              {isResending ? 'Sending...' : 'Resend Code'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
