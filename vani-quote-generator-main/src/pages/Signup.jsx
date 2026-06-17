// src/pages/Signup.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../services/api';
import Navbar from '../components/Navbar';
import InputField from '../components/InputField';
import Button from '../components/Button';
import ErrorAlert from '../components/ErrorAlert';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signup({ name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-surfaceLow rounded-card p-8 md:p-12 shadow-floating max-w-md w-full border border-borderGhost animate-fadeIn">
          <h2 className="font-display text-3xl text-textPrimary mb-2 text-center">Join Vani</h2>
          <p className="font-body text-textSecondary text-center mb-8">Create an account to save your reflections.</p>
          
          <ErrorAlert message={error} onDismiss={() => setError(null)} />
          
          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            <InputField type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
            <InputField type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <InputField type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button type="submit" loading={loading} className="w-full">Sign Up</Button>
          </form>
          
          <p className="mt-8 text-center font-body text-sm text-textSecondary">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
