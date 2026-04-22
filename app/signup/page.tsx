'use client';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ firstName: '', username: '', email: '', password: '', role: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setLoading(true);
    setError('');
    const { data, error: err } = await supabase.auth.signUp({ email: form.email, password: form.password });
    if (err) { setError(err.message); setLoading(false); return; }
    await supabase.from('profiles').insert({ id: data.user?.id, first_name: form.firstName, username: form.username, role: form.role });
    router.push('/offer-builder');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D0D', display: 'flex', fontFamily: 'Inter, sans-serif' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;700&display=swap'); *{box-sizing:border-box;margin:0;padding:0;} input{outline:none;}`}</style>
      <div style={{ flex: 1, background: 'linear-gradient(135deg,#0a0a0a 0%,#1a0505 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 60, borderRight: '1px solid #1e1e1e' }}>
        <div style={{ width: 4, height: 60, background: '#C0392B', marginBottom: 32, boxShadow: '0 0 20px #C0392B' }} />
        <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 72, color: '#F0F0F0', letterSpacing: 6, lineHeight: 1, textAlign: 'center' }}>SETTER<br /><span style={{ color: '#C0392B' }}>OS</span></h1>
        <p style={{ color: '#6B6B6B', fontSize: 14, letterSpacing: 3, marginTop: 20, textAlign: 'center', fontWeight: 600 }}>FROM COLD TO CLOSED.</p>
      </div>
      <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 60 }}>
        <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 42, color: '#F0F0F0', letterSpacing: 3, marginBottom: 8 }}>CREATE ACCOUNT</h2>
        <p style={{ color: '#6B6B6B', fontSize: 13, marginBottom: 36, letterSpacing: 1 }}>Join the platform. Build your script.</p>
        {[{label:'FIRST NAME',key:'firstName',type:'text'},{label:'USERNAME',key:'username',type:'text'},{label:'EMAIL',key:'email',type:'email'},{label:'PASSWORD',key:'password',type:'password'}].map(f => (
          <div key={f.key} style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontFamily: 'Bebas Neue', fontSize: 12, letterSpacing: 3, color: '#6B6B6B', marginBottom: 6 }}>{f.label}</label>
            {f.key === 'username' && form.username && <p style={{ fontSize: 11, color: '#C0392B', marginBottom: 4 }}>setteros.app/u/{form.username}</p>}
            <input type={f.type} value={(form as any)[f.key]} onChange={e => setForm(p => ({...p,[f.key]:e.target.value}))}
              style={{ width: '100%', background: '#141414', border: '1px solid #2a2a2a', borderRadius: 4, color: '#F0F0F0', padding: '12px 16px', fontSize: 14, fontWeight: 600 }}
              onFocus={e => e.target.style.borderColor='#C0392B'} onBlur={e => e.target.style.borderColor='#2a2a2a'} />
          </div>
        ))}
        <label style={{ display: 'block', fontFamily: 'Bebas Neue', fontSize: 12, letterSpacing: 3, color: '#6B6B6B', marginBottom: 10 }}>YOUR ROLE</label>
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          {['setter','closer'].map(r => (
            <button key={r} onClick={() => setForm(p => ({...p,role:r}))}
              style={{ flex: 1, padding: 16, border: `2px solid ${form.role===r?'#C0392B':'#2a2a2a'}`, borderRadius: 6, background: form.role===r?'#C0392B18':'#141414', color: form.role===r?'#C0392B':'#6B6B6B', fontFamily: 'Bebas Neue', fontSize: 18, letterSpacing: 3, cursor: 'pointer' }}>
              {r.toUpperCase()}
            </button>
          ))}
        </div>
        {error && <p style={{ color: '#C0392B', fontSize: 13, marginBottom: 16 }}>{error}</p>}
        <button onClick={handle} disabled={loading}
          style={{ width: '100%', padding: 16, background: '#C0392B', border: 'none', borderRadius: 4, color: '#F0F0F0', fontFamily: 'Bebas Neue', fontSize: 18, letterSpacing: 4, cursor: 'pointer' }}>
          {loading ? 'CREATING...' : 'CREATE MY ACCOUNT'}
        </button>
        <p style={{ color: '#3a3a3a', fontSize: 13, marginTop: 20, textAlign: 'center' }}>Already have an account? <a href="/login" style={{ color: '#C0392B', textDecoration: 'none', fontWeight: 700 }}>Sign In</a></p>
      </div>
    </div>
  );
}
