import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import useAuthStore from '../stores/authStore';
import FadeIn from '../components/FadeIn';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { register, loading, error, clearError } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => { e.preventDefault(); const success = await register(email, fullName, password); if (success) navigate('/'); };

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center justify-center px-5">
      <FadeIn animation="scale-up">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <p className="font-heading text-2xl font-bold text-chocolate mb-1">
              Mhide<span className="text-rose">Cakes</span>
            </p>
            <h1 className="text-3xl font-heading font-bold text-chocolate mb-2 mt-6">Create Account</h1>
            <p className="text-sm text-muted">Join MhideCakesandMore</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="p-3 bg-red-light border border-red/20 text-red text-xs text-center rounded-xl font-medium">{error}</div>}
            <div>
              <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => { setFullName(e.target.value); clearError(); }}
                className="input-field" placeholder="Jane Doe" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Email</label>
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); clearError(); }}
                className="input-field" placeholder="you@example.com" required />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); clearError(); }}
                  className="input-field pr-11" placeholder="Min 6 characters" minLength={6} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted/30 hover:text-rose transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={1.5} /> : <Eye className="w-4 h-4" strokeWidth={1.5} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full py-3.5 disabled:opacity-40">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-xs text-muted mt-6">
            Already have an account? <Link to="/login" className="text-rose font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </FadeIn>
    </div>
  );
}
