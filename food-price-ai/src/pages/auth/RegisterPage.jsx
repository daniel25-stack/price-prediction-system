import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, Leaf } from 'lucide-react';
import Input from '../../components/ui/Input';
import { useAuth } from '../../hooks/useAuth';

// ── Avatar group ──────────────────────────────────────────────────────────────
const AVATARS = [
  { initials: 'RK', bg: '#22C55E' },
  { initials: 'AM', bg: '#16A34A' },
  { initials: 'JL', bg: '#15803D' },
];

function AvatarGroup() {
  return (
    <div className="flex -space-x-2.5">
      {AVATARS.map(({ initials, bg }) => (
        <div
          key={initials}
          className="w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
          style={{ backgroundColor: bg }}
        >
          {initials}
        </div>
      ))}
      <div className="w-8 h-8 rounded-full border-2 border-white/20 bg-green-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
        +12
      </div>
    </div>
  );
}

// ── Validation ────────────────────────────────────────────────────────────────
function validate({ name, email, password, confirm, agreed }) {
  const errors = {};
  if (!name.trim())
    errors.name = 'Full name is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Enter a valid email address.';
  if (password.length < 8)
    errors.password = 'Password must be at least 8 characters.';
  if (password !== confirm)
    errors.confirm = 'Passwords do not match.';
  if (!agreed)
    errors.agreed = 'You must agree to the terms to continue.';
  return errors;
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', agreed: false });
  const [errors, setErrors] = useState({});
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
      <div className="relative lg:hidden overflow-hidden bg-gradient-to-r from-[#0A1F0A] to-[#1a3a1a] px-6 py-8">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(34,197,94,0.25) 0%, transparent 70%)' }}
        />
        <div className="relative flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-xl bg-green-500 flex items-center justify-center">
            <Leaf size={15} className="text-white" />
          </div>
          <span className="text-white font-semibold text-sm">Food Price Prediction</span>
        </div>
        <h2 className="relative text-xl font-bold text-white leading-snug max-w-xs">
          Empowering Food Security through Data
        </h2>
      </div>

      {/* ── Left Panel (desktop only) ────────────────────────────────────────── */}
      <div className="relative hidden lg:flex flex-col p-10 overflow-hidden bg-gradient-to-br from-[#0A1F0A] to-[#111111]">

        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(34,197,94,0.20) 0%, transparent 70%)',
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-green-500 flex items-center justify-center shadow-lg">
            <Leaf size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold tracking-tight">Food Price Prediction</span>
        </div>

        {/* Headline */}
        <div className="relative flex-1 flex flex-col justify-center py-16">
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Empowering Food Security through Data
          </h1>
          <p className="text-lg text-green-100/80 leading-relaxed max-w-sm">
            Join our academic initiative to predict global food prices using advanced machine learning
            models. Together, we can build a more resilient global food system.
          </p>
        </div>

        {/* Floating researcher card */}
        <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-5 mb-8">
          <AvatarGroup />
          <p className="text-white font-semibold mt-3">Join 500+ researchers</p>
          <p className="text-white/60 text-sm mt-0.5">Collaborating across 40+ institutions</p>
        </div>

        {/* Footer */}
        <p className="relative text-white/50 text-xs">
          © 2024 University Machine Learning Lab. All rights reserved.
        </p>
      </div>

      {/* ── Right Panel ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">

          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-1">Create your account</h2>
            <p className="text-sm text-text-secondary">
              Start contributing to global food security research.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

            <Input
              id="name"
              label="Full Name"
              placeholder="Jane Doe"
              value={form.name}
              onChange={field('name')}
              leftIcon={User}
              error={errors.name}
            />

            <Input
              id="email"
              label="Email Address"
              type="email"
              placeholder="jane@university.edu"
              value={form.email}
              onChange={field('email')}
              leftIcon={Mail}
              error={errors.email}
            />

            {/* Password row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="password"
                label="Password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={field('password')}
                leftIcon={Lock}
                error={errors.password}
              />
              <Input
                id="confirm"
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={form.confirm}
                onChange={field('confirm')}
                leftIcon={ShieldCheck}
                error={errors.confirm}
              />
            </div>

            {/* Terms checkbox */}
            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.agreed}
                  onChange={field('agreed')}
                  className="mt-0.5 w-4 h-4 rounded border-border-default text-primary focus:ring-primary cursor-pointer"
                />
                <span className="text-sm text-text-secondary leading-snug">
                  I agree to the{' '}
                  <Link to="/terms" className="text-primary hover:underline font-medium">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-primary hover:underline font-medium">
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.agreed && (
                <p className="text-xs text-danger mt-1 ml-6">{errors.agreed}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 mt-1"
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-sm text-text-secondary mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
