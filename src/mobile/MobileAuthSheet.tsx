import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, UserCheck } from 'lucide-react';
import { GalleLogo } from '../components/GalleLogo';

export interface VisitorProfile {
  name: string;
  email: string;
  isGuest: boolean;
}

interface MobileAuthSheetProps {
  currentUser: VisitorProfile | null;
  onAuthSuccess: (user: VisitorProfile) => void;
  onClose: () => void;
}

export function MobileAuthSheet({
  currentUser,
  onAuthSuccess,
  onClose,
}: MobileAuthSheetProps) {
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (mode === 'register' && name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError(null);
    onAuthSuccess({
      name:
        mode === 'register'
          ? name.trim()
          : trimmedEmail.split('@')[0] || 'Visitor',
      email: trimmedEmail,
      isGuest: false,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-surface text-on-surface">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Back"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-card text-on-surface cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          Visitor Account
        </span>
        <div className="w-11" />
      </div>

      <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-3">
        <div>
          <div className="flex flex-col items-center text-center">
            <GalleLogo className="h-12 w-12" />
            <h1 className="mt-3 text-xl font-bold text-on-surface">
              Visitor Account
            </h1>
            <p className="mt-1 text-xs text-on-surface-variant max-w-[260px]">
              Sync saved stops and offline fort maps across devices.
            </p>
          </div>

          {currentUser && !currentUser.isGuest && (
            <div className="mt-4 flex items-center justify-between rounded-[14px] border border-primary/40 bg-primary/10 p-3 text-xs">
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-4 w-4 text-primary shrink-0" />
                <div>
                  <div className="font-bold text-on-surface">{currentUser.name}</div>
                  <div className="text-on-surface-variant">{currentUser.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAuthSuccess({ name: 'Guest Visitor', email: '', isGuest: true })
                }
                className="font-semibold text-error cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}

          {/* Pill Tabs */}
          <div className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-outline-variant bg-surface-card p-1">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError(null);
              }}
              className={`min-h-[40px] rounded-full text-xs font-bold transition cursor-pointer ${
                mode === 'signin'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`min-h-[40px] rounded-full text-xs font-bold transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Card Form Container */}
          <form
            onSubmit={handleSubmit}
            className="mt-4 space-y-3.5 rounded-[16px] border border-outline-variant bg-surface-card p-4"
            noValidate
          >
            {mode === 'register' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nimal Perera"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nimal.perera@galle.lk"
                className="w-full rounded-[12px] border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs">
                <label className="font-semibold text-on-surface-variant">
                  Password
                </label>
                <span className="font-semibold text-primary">Forgot password?</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-[12px] border border-outline-variant bg-surface px-3.5 py-2.5 pr-11 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-[10px] border border-error/40 bg-error-container px-3 py-2 text-xs font-medium text-error"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="min-h-[44px] w-full rounded-full bg-primary py-2.5 text-sm font-bold text-on-primary shadow-md cursor-pointer"
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              onAuthSuccess({ name: 'Guest Visitor', email: '', isGuest: true });
            }}
            className="min-h-[44px] w-full rounded-full border border-outline-variant bg-surface-card py-2.5 text-xs font-semibold text-on-surface cursor-pointer"
          >
            Continue as Guest
          </button>
          <p className="mt-2 text-center text-[11px] text-on-surface-variant">
            Guest mode saves your itinerary locally on this device.
          </p>
        </div>
      </div>
    </div>
  );
}
