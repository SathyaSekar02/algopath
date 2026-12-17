import { useState } from 'react';
import { X, BookOpen, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AuthModal({ onClose }) {
  const { authenticate } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      await authenticate(mode === 'login' ? 'login' : 'register', mode === 'login' ? { email, password } : { name, email, password });
      onClose();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="auth-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-close" onClick={onClose} aria-label="Close sign in"><X size={18}/></button>
      <div className="auth-brand"><span className="brand-mark"><BookOpen size={20}/></span><span>algo<span className="brand-accent">path</span></span></div>
      <span className="eyebrow">YOUR DSA LEARNING SPACE</span>
      <h2 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
      <p className="auth-subtitle">{mode === 'login' ? 'Sign in to keep your learning profile organised.' : 'Create an account to set up your AlgoPath profile.'}</p>
      <div className="auth-tabs"><button className={mode==='login'?'active':''} onClick={()=>{setMode('login');setError('')}}>Sign in</button><button className={mode==='register'?'active':''} onClick={()=>{setMode('register');setError('')}}>Create account</button></div>
      <form onSubmit={handleSubmit} className="auth-form">
        {mode === 'register' && <label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your name" autoComplete="name" required minLength={2}/></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></label>
        <label>Password<span className="password-field"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode==='register'?'At least 8 characters':'Enter your password'} autoComplete={mode==='login'?'current-password':'new-password'} required minLength={mode==='register'?8:1}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></span></label>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="auth-submit" type="submit" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
      </form>
      <p className="auth-footnote">You can browse AlgoPath without signing in. Account credentials are handled by the local AlgoPath API.</p>
    </section>
  </div>;
}
