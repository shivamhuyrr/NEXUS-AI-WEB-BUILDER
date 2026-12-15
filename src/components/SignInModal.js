import React, { useState } from 'react';
import { X, LogIn } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const SignInModal = () => {
  const { isAuthModalOpen, closeAuthModal, signIn } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    signIn({ name, email });
    setName('');
    setEmail('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
    >
      <div className="surface-panel w-full max-w-md rounded-xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 id="signin-modal-title" className="text-lg font-semibold font-display">
            Sign in to Nexus AI
          </h2>
          <button
            type="button"
            onClick={closeAuthModal}
            className="interactive-btn p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close sign in modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-5">
          Sign in to save your personalized chat history and access previous builds anytime.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="signin-name" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Name
            </label>
            <input
              id="signin-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Shivam Chauhan"
              className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="signin-email" className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Email
            </label>
            <input
              id="signin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2 rounded-lg text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeAuthModal}
              className="secondary-button px-4 py-2 rounded-lg text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="primary-button px-4 py-2 rounded-lg text-sm flex items-center gap-1.5"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignInModal;
