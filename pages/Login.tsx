import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { loginMock } from '../services/dataService';
import { Button } from '../components/Button';
import { BarChart2 } from 'lucide-react';
import { UserRole } from '../types';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const isRegister = location.pathname === '/register';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call an API
    if (email) {
      // Mock logic: if email contains "admin", log in as admin
      const role = email.includes('admin') ? UserRole.ADMIN : UserRole.USER;
      loginMock(email, role);
      navigate('/app/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-center mb-6">
           <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BarChart2 className="text-white w-6 h-6" />
            </div>
        </div>
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="text-center text-gray-500 mb-8">
          {isRegister ? 'Start building backlinks in minutes.' : 'Sign in to manage your campaigns.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <Button type="submit" className="w-full h-11 text-base">
             {isRegister ? 'Sign Up' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          {isRegister ? (
            <>Already have an account? <Link to="/login" className="text-indigo-600 font-medium hover:underline">Sign In</Link></>
          ) : (
            <>Don't have an account? <Link to="/register" className="text-indigo-600 font-medium hover:underline">Sign Up</Link></>
          )}
        </div>
        
        {!isRegister && (
           <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-center text-gray-400">
              <p>Demo Hint: Use "admin@test.com" to see admin role.</p>
              <p>Any other email for regular user.</p>
           </div>
        )}
      </div>
    </div>
  );
};