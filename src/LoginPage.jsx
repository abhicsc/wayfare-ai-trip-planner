import React, { useState } from 'react';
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
  CheckCircle2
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

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState(null);
  const [notFoundEmail, setNotFoundEmail] = useState(null);

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError(null);
    setNotFoundEmail(null);
  };

  const handleSubmit = (e) => {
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
      const existing = users.find((u) => u.email === trimmedEmail);
      if (existing) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }
      const displayName = name.trim() || trimmedEmail.split('@')[0];
      const newUser = {
        name: displayName,
        email: trimmedEmail,
        password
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

  const handleQuickCreateFromEmail = () => {
    if (!notFoundEmail) return;
    const users = getStoredUsers();
    const displayName = notFoundEmail.split('@')[0];
    const newUser = {
      name: displayName,
      email: notFoundEmail,
      password
    };
    saveStoredUsers([...users, newUser]);
    onLogin({ name: newUser.name, email: newUser.email }, rememberMe);
  };

  const handleDemoLogin = () => {
    const demoUser = { name: 'Traveler', email: 'demo@wayfare.app' };
    onLogin(demoUser, true);
  };

  return (
    <div className="app-scene login-scene">
      <HeritageBackdrop />
      <nav className="site-nav" aria-label="Login navigation">
        <div className="hero-nav">
          <div className="brand-lockup">
            <span className="brand-symbol"><Plane className="w-5 h-5" /></span>
            <span className="brand-name">Wayfare<span>AI TRIP PLANNER</span></span>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="login-demo-pill"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Try demo account
          </button>
        </div>
      </nav>

      <main className="login-main">
        <div className="login-grid">
          <section className="login-intro">
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Personal trip workspace</span>
            </div>
            <h1 className="login-title">
              {mode === 'signin' ? (
                <>
                  Welcome back.
                  <span>Pick up your next journey.</span>
                </>
              ) : (
                <>
                  Plan with purpose.
                  <span>Start with your email.</span>
                </>
              )}
            </h1>
            <p className="login-subtitle">
              Sign in with your email to craft day-by-day itineraries, explore curated stays, and
              keep your travel ideas in one calm place.
            </p>

            <ul className="login-perks">
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>AI-crafted itineraries tailored to your pace and style</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Handpicked stays &amp; activities with Indian Rupee estimates</span>
              </li>
              <li>
                <CheckCircle2 className="w-4 h-4" />
                <span>Print-ready travel plans whenever you are ready to go</span>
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
                  {mode === 'signin' ? 'Email & password' : 'Saved locally'}
                </span>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <div className="login-error-body">
                    <span>{error}</span>
                    {notFoundEmail && (
                      <button
                        type="button"
                        onClick={handleQuickCreateFromEmail}
                        className="login-inline-create"
                      >
                        Create account with {notFoundEmail}
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className="login-submit">
                <span>{mode === 'signin' ? 'Sign in with Email' : 'Create account'}</span>
                <ArrowRight className="w-4 h-4" />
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

      <footer className="site-footer">
        <span className="footer-brand">Wayfare<span>.</span></span>
        <span className="footer-credit">Made by Abhijeet Sharma</span>
        <span>Made for thoughtful trips, and the good stories along the way.</span>
      </footer>
    </div>
  );
}
