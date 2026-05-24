import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signIn, signUp, isFirebaseConfigured } from '../services/firebase';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginDemo } = useAuth();

  const firebaseReady = isFirebaseConfigured();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (!firebaseReady) {
        loginDemo({ name: name || 'Demo User', email: email || 'demo@saferoute.app' });
        navigate('/home');
        return;
      }
      if (mode === 'signup') {
        await signUp(email, password, name);
      } else {
        await signIn(email, password);
      }
      navigate('/home');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const tryDemo = () => {
    loginDemo({ name: 'Ananya', email: 'demo@saferoute.app', phone: '' });
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-navy-950 px-6 py-10">
      <div className="mx-auto max-w-md">
        <Link to="/" className="text-sm text-slate-500 hover:text-slate-300">
          ← Back
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-white">
          {mode === 'login' ? 'Welcome back' : 'Create account'}
        </h1>
        <p className="mt-2 text-slate-400">Sign in to access your safety dashboard</p>

        {!firebaseReady && (
          <Card className="mt-4 !border-amber-500/40 bg-amber-500/10">
            <p className="text-sm text-amber-200">
              Firebase not configured — use <strong>Demo Login</strong> or add{' '}
              <code className="text-xs">.env</code> keys.
            </p>
          </Card>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <Input
              label="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={firebaseReady}
              placeholder="Your name"
            />
          )}
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required={firebaseReady}
            placeholder="you@email.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={firebaseReady && mode !== 'demo'}
            placeholder="••••••••"
            minLength={6}
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <Button variant="ghost" fullWidth className="mt-3" onClick={tryDemo}>
          Continue in Demo Mode
        </Button>

        <p className="mt-6 text-center text-sm text-slate-400">
          {mode === 'login' ? (
            <>
              New here?{' '}
              <button
                type="button"
                className="text-accent-light font-medium"
                onClick={() => setMode('signup')}
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Have an account?{' '}
              <button
                type="button"
                className="text-accent-light font-medium"
                onClick={() => setMode('login')}
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
