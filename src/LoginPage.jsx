import React, { useEffect, useState } from 'react';
import {
  Plane,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import HeritageBackdrop from './HeritageBackdrop.jsx';

const USERS_STORAGE_KEY = 'wayfare_users';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [signupStep, setSignupStep] = useState('details'); // 'details' | 'otp'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState(null);
  const [notFoundEmail, setNotFoundEmail] = useState(null);

  // OTP state
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpExpiresAt, setOtpExpiresAt] = useState(0);
  const [otpPreviewCode, setOtpPreviewCode] = useState(null);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setSignupStep('details');
    setOtpInput('');
    setOtpPreviewCode(null);
    setError(null);
    setNotFoundEmail(null);
  };

  const dispatchOtpEmail = async (targetEmail, displayName, code) => {
    setSendingOtp(true);
    setError(null);
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'otp',
          to: targetEmail,
          subject: `Your Wayfare verification code: ${code}`,
          text: `Hi ${displayName},\n\nYour Wayfare email verification OTP is: ${code}\nThis code expires in 5 minutes.\n\nSafe travels,\nWayfare AI Trip Planner`,
          html: `<div style="font-family:sans-serif;max-width:480px;padding:20px;border:1px solid #e5e7eb;border-radius:12px;">
            <h2 style="margin:0 0 8px;color:#111827;">Verify your Wayfare email</h2>
            <p style="color:#4b5563;">Hi ${displayName}, enter this 6-digit code to finish creating your account:</p>
            <div style="font-size:28px;font-weight:700;letter-spacing:6px;padding:14px 18px;background:#f3f4f6;border-radius:10px;text-align:center;color:#111827;margin:16px 0;">${code}</div>
            <p style="color:#6b7280;font-size:12px;">This code expires in 5 minutes.</p>
          </div>`
        })
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.deliveredVia === 'resend') {
          setOtpPreviewCode(null);
        } else {
          setOtpPreviewCode(code);
        }
      } else {
        setOtpPreviewCode(code);
      }
    } catch {
      setOtpPreviewCode(code);
    } finally {
      setSendingOtp(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setNotFoundEmail(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const users = getStoredUsers();

    if (mode === 'signup') {
      if (signupStep === 'details') {
        const existing = users.find((u) => u.email === trimmedEmail);
        if (existing) {
          setError('An account with this email already exists. Please sign in.');
          return;
        }
        const code = generateOtp();
        const displayName = name.trim() || trimmedEmail.split('@')[0];
        setGeneratedOtp(code);
        setOtpExpiresAt(Date.now() + 5 * 60 * 1000);
        setOtpInput('');
        setResendCooldown(30);
        await dispatchOtpEmail(trimmedEmail, displayName, code);
        setSignupStep('otp');
        return;
      }

      // Step 2: Verify OTP
      if (!otpInput.trim()) {
        setError('Please enter the 6-digit OTP sent to your email.');
        return;
      }
      if (Date.now() > otpExpiresAt) {
        setError('This OTP has expired. Please resend a new OTP.');
        return;
      }
      if (otpInput.trim() !== generatedOtp) {
        setError('Invalid OTP code. Please check and try again.');
        return;
      }

      const displayName = name.trim() || trimmedEmail.split('@')[0];
      const newUser = {
        name: displayName,
        email: trimmedEmail,
        password,
        verified: true
      };
      saveStoredUsers([...users, newUser]);
      onLogin({ name: newUser.name, email: newUser.email }, rememberMe);
      return;
    }

    // Sign in mode
    const matchedUser = users.find((u) => u.email === trimmedEmail);
    if (!matchedUser) {
      setError('No account found for this email address.');
      setNotFoundEmail(trimmedEmail);
      return;
    }
    if (matchedUser.password !== password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    onLogin({ name: matchedUser.name, email: matchedUser.email }, rememberMe);
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || sendingOtp) return;
    const trimmedEmail = email.trim().toLowerCase();
    const displayName = name.trim() || trimmedEmail.split('@')[0];
    const code = generateOtp();
    setGeneratedOtp(code);
    setOtpExpiresAt(Date.now() + 5 * 60 * 1000);
    setResendCooldown(30);
    await dispatchOtpEmail(trimmedEmail, displayName, code);
  };

  const handleSwitchToCreateFromEmail = () => {
    if (!notFoundEmail) return;
    setEmail(notFoundEmail);
    switchMode('signup');
  };

  const handleDemoLogin = () => {
    onLogin({ name: 'Traveler', email: 'demo@wayfare.app' }, true);
  };

  return (
    <div className="app-scene login-scene">
      <HeritageBackdrop />
      <nav className="site-nav" aria-label="Login navigation">
        <div className="hero-nav">
          <div className="brand-lockup">
            <span className="brand-symbol"><Plane className="w-4 h-4" /></span>
            <span className="brand-name">Wayfare<span>AI TRIP PLANNER</span></span>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="login-demo-pill"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try demo</span>
          </button>
        </div>
      </nav>

      <main className="login-main">
        <div className="login-grid">
          <section className="login-intro">
            <span className="section-pill">
              <Sparkles className="w-3.5 h-3.5" />
              Personal Trip Workspace
            </span>
            <h1 className="login-title">
              {mode === 'signin' ? (
                <>
                  Welcome back.
                  <span>Pick up your next journey.</span>
                </>
              ) : (
                <>
                  Plan with purpose.
                  <span>Verify with email OTP.</span>
                </>
              )}
            </h1>
            <p className="login-subtitle">
              Sign in with your email to craft day-by-day itineraries, save trips to your account,
              and export PDFs or email your travel plan.
            </p>

            <ul className="login-perks">
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Multi-page AI trip planning with INR estimates</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Email OTP verification when creating a new account</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Download PDF or email your itinerary in one click</span>
              </li>
            </ul>
          </section>

          <section className="login-card" aria-label="Email authentication">
            <div className="login-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                className={`login-tab ${mode === 'signin' ? 'active' : ''}`}
                onClick={() => switchMode('signin')}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signup'}
                className={`login-tab ${mode === 'signup' ? 'active' : ''}`}
                onClick={() => switchMode('signup')}
              >
                Create account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="login-form" noValidate>
              {mode === 'signup' && signupStep === 'otp' ? (
                <>
                  <div className="otp-header-box">
                    <ShieldCheck className="w-5 h-5 text-[#58c7b6] shrink-0" />
                    <div>
                      <strong>Verify your email</strong>
                      <p>Enter the 6-digit OTP sent to <span>{email.trim().toLowerCase()}</span></p>
                    </div>
                  </div>

                  {otpPreviewCode && (
                    <div className="otp-preview-box" role="status">
                      <span>Email OTP Preview:</span>
                      <strong>{otpPreviewCode}</strong>
                    </div>
                  )}

                  <div className="login-field">
                    <label htmlFor="login-otp">6-Digit Email OTP</label>
                    <div className="login-input-wrap">
                      <ShieldCheck className="w-4 h-4 login-input-icon" />
                      <input
                        id="login-otp"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="Enter 6-digit OTP"
                        autoComplete="one-time-code"
                        className="otp-code-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="otp-actions-row">
                    <button
                      type="button"
                      className="otp-link-btn"
                      onClick={() => {
                        setSignupStep('details');
                        setError(null);
                      }}
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Change email
                    </button>
                    <button
                      type="button"
                      className="otp-link-btn"
                      disabled={resendCooldown > 0 || sendingOtp}
                      onClick={handleResendOtp}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${sendingOtp ? 'animate-spin' : ''}`} />
                      {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {mode === 'signup' && (
                    <div className="login-field">
                      <label htmlFor="login-name">Full name</label>
                      <div className="login-input-wrap">
                        <User className="w-4 h-4 login-input-icon" />
                        <input
                          id="login-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Abhijeet Sharma"
                          autoComplete="name"
                        />
                      </div>
                    </div>
                  )}

                  <div className="login-field">
                    <label htmlFor="login-email">Email address</label>
                    <div className="login-input-wrap">
                      <Mail className="w-4 h-4 login-input-icon" />
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </div>
                  </div>

                  <div className="login-field">
                    <label htmlFor="login-password">Password</label>
                    <div className="login-input-wrap">
                      <Lock className="w-4 h-4 login-input-icon" />
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                        required
                      />
                      <button
                        type="button"
                        className="login-eye-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="login-options">
                    <label className="login-remember">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Keep me signed in</span>
                    </label>
                    <span className="login-hint-text">
                      {mode === 'signin' ? 'Email & password' : 'OTP verified'}
                    </span>
                  </div>
                </>
              )}

              {error && (
                <div className="login-error" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <div className="login-error-body">
                    <span>{error}</span>
                    {notFoundEmail && (
                      <button
                        type="button"
                        onClick={handleSwitchToCreateFromEmail}
                        className="login-inline-create"
                      >
                        Create account with {notFoundEmail} →
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className="login-submit" disabled={sendingOtp}>
                {sendingOtp ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <span>
                      {mode === 'signin'
                        ? 'Sign in with Email'
                        : signupStep === 'details'
                        ? 'Send Verification OTP'
                        : 'Verify & Create Account'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="login-divider">
                <span>or</span>
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="login-demo-btn"
              >
                Continue with Demo Email (demo@wayfare.app)
              </button>
            </form>
          </section>
        </div>
      </main>

      <footer className="touri-footer">
        <div className="footer-inner" style={{ textAlign: 'center', color: '#9fa4b5', fontSize: '.78rem' }}>
          <span>Wayfare AI Trip Planner · Made by Abhijeet Sharma</span>
        </div>
      </footer>
    </div>
  );
}
