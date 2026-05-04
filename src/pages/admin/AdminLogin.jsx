import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Mail, Factory, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PerspectiveCard from '../../components/ui/PerspectiveCard';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background pt-20 px-4">
      <PerspectiveCard tiltMax={10} glareOpacity={0.1} className="w-full max-w-md">
        <div className="card-static p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
              <Factory size={28} className="!text-white" />
            </div>
            <h1 className="text-2xl font-bold text-secondary">Admin Login</h1>
            <p className="text-text-muted text-sm mt-1">Access the management dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-secondary mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-light !pl-10" placeholder="admin@industech.com" required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="input-light !pl-10 !pr-10" placeholder="••••••••" required />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-secondary">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn-primary w-full mt-2">Sign In</button>
          </form>

          <p className="text-center text-text-muted text-xs mt-6">Demo: Enter any email/password to proceed</p>
        </div>
      </PerspectiveCard>
    </div>
  );
};

export default AdminLogin;
