import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Leaf } from 'lucide-react';
import Input from '../../components/ui/Input';
import Checkbox from '../../components/ui/Checkbox';
import { useAuth } from '../../hooks/useAuth';

// ── Decorative SVG curves ─────────────────────────────────────────────────────
function CurvedOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
      viewBox="0 0 600 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M-80 250 C80 50 300 450 580 200" stroke="white" strokeWidth="90" strokeLinecap="round" />
      <path d="M-60 600 C100 400 350 800 640 550" stroke="white" strokeWidth="70" strokeLinecap="round" />
      <path d="M50 900 C220 700 420 1000 700 800" stroke="white" strokeWidth="55" strokeLinecap="round" />
      <path d="M300 -60 C350 120 500 -40 650 80" stroke="white" strokeWidth="45" strokeLinecap="round" />
    </svg>
  );
}

// ── Google icon ───────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908C16.658 14.013 17.64 11.705 17.64 9.2z" fill="#4285F4" />
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853" />
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335" />
    </svg>
  );
}

// ── Validation ────────────────────────────────────────────────────────────────
function validate({ email, password }) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address.';
  if (!password.trim())
    errors.password = 'Password is required.';
  return errors;
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function field(key) {
    return (e) =>
      setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    await login(form.email, form.password);
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* ── Mobile gradient banner (visible on <lg) ──────────────────────────── */}
      <div className="relative lg:hidden overflow-hidden bg-gradient-to-r from-[#3B82F6] via-[#06B6D4] to-[#10B981] px-6 py-8">
        <CurvedOverlay />
        <div className="relative flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Leaf size={15} className="text-white" />
          </div>
          <span className="text-white font-semibold text-sm">Food Price Prediction</span>
        </div>
        <h2 className="relative text-xl font-bold text-white leading-snug max-w-xs">
          Machine Learning-Based Food Price Prediction System
        </h2>
      </div>

      {/* ── Left Panel (desktop only) ────────────────────────────────────────── */}
      <div className="relative hidden lg:flex flex-col p-10 overflow-hidden bg-gradient-to-br from-[#3B82F6] via-[#06B6D4] to-[#10B981]">
        <CurvedOverlay />

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <Leaf size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold tracking-tight">Food Price Prediction</span>
        </div>

        {/* Headline */}
        <div className="relative flex-1 flex flex-col justify-center py-16">
          <h1 className="text-4xl font-bold text-white leading-tight mb-6">
            Machine Learning-Based Food Price Prediction System
          </h1>
          <p className="text-base text-white/90 leading-relaxed max-w-sm">
            Leveraging advanced AI algorithms to provide accurate market forecasting and data-driven
            insights for global food security. Empowering researchers and policymakers with real-time
            predictive analytics.
          </p>
        </div>

        {/* Footer */}
        <p className="relative text-white/60 text-xs">
          © 2024 University Research Initiative
        </p>
      </div>

      {/* ── Right Panel ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-text-primary mb-1.5">Welcome Back</h2>
            <p className="text-sm text-text-secondary">
              Enter your credentials to access the dashboard.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="you@university.edu"
              value={form.email}
              onChange={field('email')}
              leftIcon={Mail}
              error={errors.email}
            />

            {/* Password — custom label row for the "Forgot Password?" link */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-text-primary">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline font-medium">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-muted">
                  <Lock size={16} />
                </span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={field('password')}
                  className={`w-full bg-white border rounded-lg py-3 pl-10 pr-10 text-sm transition focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.password ? 'border-danger' : 'border-border-default'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-text-muted hover:text-text-primary transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-danger">{errors.password}</p>
              )}
            </div>

            {/* Remember me */}
            <Checkbox
              id="remember"
              label="Keep me logged in"
              checked={form.remember}
              onChange={field('remember')}
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 mt-1"
            >
              Sign In →
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-1">
              <div className="flex-1 h-px bg-border-default" />
              <span className="text-xs text-text-muted uppercase tracking-widest whitespace-nowrap">
                or continue with
              </span>
              <div className="flex-1 h-px bg-border-default" />
            </div>

            {/* Google button */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-3 py-2.5 rounded-lg bg-white border border-border-default hover:bg-gray-50 text-sm font-medium text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <GoogleIcon />
              Sign in with Google Account
            </button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
