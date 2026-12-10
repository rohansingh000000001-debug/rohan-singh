import React, { useState } from 'react';
import { Eye, EyeOff, ImagePlus, LogIn, Sparkles, UserPlus } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { ATTACHED_IMAGES } from '../data/seedData';
import { SGMonogram, SmartAvatar } from '../components/VisualMedia';

const PRESET_AVATARS = [
  { label: 'Aarav', url: ATTACHED_IMAGES.aarav },
  { label: 'Priya', url: ATTACHED_IMAGES.priya },
  { label: 'Rohan', url: ATTACHED_IMAGES.rohan },
  { label: 'Ananya', url: ATTACHED_IMAGES.ananya },
  { label: 'Kabir', url: ATTACHED_IMAGES.kabir },
];

export function LoginPage() {
  const { loginDemo, loginWithCredentials, navigate } = useCommunity();
  const [identifier, setIdentifier] = useState('aarav.sharma@sahwajpur.in');
  const [password, setPassword] = useState('hazaaryaadein2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 4) {
      setError('Please enter your handle/email and a valid password (min 4 chars).');
      return;
    }
    setError('');
    loginWithCredentials(identifier);
  };

  return (
    <div className="min-h-screen bg-main-bg text-main-text flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-2xl">
        {/* Brand Showcase Column */}
        <div className="md:col-span-5 bg-secondary-bg border-b md:border-b-0 md:border-r border-border-subtle p-8 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <SGMonogram size={44} />
              <div>
                <h1 className="font-headline text-2xl font-bold tracking-tight text-main-text">
                  SAHWAJPUR GROUP
                </h1>
                <p className="text-sm font-medium text-highlight">Ek Community, Hazaar Yaadein ❤️</p>
              </div>
            </div>
            <p className="text-sm text-secondary-text leading-relaxed">
              Apne doston, padosiyon aur Sahwajpur ki har yaad se jude rahein — stories, chai adda
              chats, cricket matches, aur local events ek hi jagah.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-border-subtle text-xs text-secondary-text">
            <div className="flex items-center justify-between">
              <span>Active Members</span>
              <span className="font-mono text-main-text tabular-nums">4,820+</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Founded by</span>
              <button
                type="button"
                onClick={() => navigate('founder')}
                className="text-highlight hover:underline font-medium"
              >
                Rohan Singh
              </button>
            </div>
          </div>
        </div>

        {/* Login Form Column */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-6">
          <div>
            <h2 className="font-headline text-2xl font-semibold text-main-text">
              Welcome back to the Adda
            </h2>
            <p className="text-sm text-secondary-text mt-1">
              Sign in with your handle or jump right in with Demo Login.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-secondary-text">Email or @handle</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="@aarav.sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-secondary-text">Password</span>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-3.5 py-2.5 pr-11 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-secondary-text hover:text-main-text"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            {error && <p className="text-xs text-error">{error}</p>}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={loginDemo}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-soft border border-border-active text-highlight hover:bg-primary-solid hover:text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>Demo Login (Aarav)</span>
              </button>
            </div>
          </form>

          <div className="pt-4 border-t border-border-subtle flex items-center justify-between text-sm">
            <span className="text-secondary-text">New to Sahwajpur Group?</span>
            <button
              type="button"
              onClick={() => navigate('signup')}
              className="font-semibold text-highlight hover:underline"
            >
              Create an account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { signupUser, navigate } = useCommunity();
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [avatar, setAvatar] = useState(ATTACHED_IMAGES.aarav);
  const [error, setError] = useState('');

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !handle.trim() || password.length < 4) {
      setError('Please enter your name, handle, and a password (min 4 chars).');
      return;
    }
    setError('');
    signupUser({ name, handle, bio, avatar });
  };

  return (
    <div className="min-h-screen bg-main-bg text-main-text flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-card-bg border border-border-subtle p-6 sm:p-8 flex flex-col gap-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SGMonogram size={40} />
            <div>
              <h1 className="font-headline text-2xl font-bold text-main-text">
                Join SAHWAJPUR GROUP
              </h1>
              <p className="text-xs font-medium text-highlight">Ek Community, Hazaar Yaadein ❤️</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-xs font-semibold text-secondary-text hover:text-highlight"
          >
            Back to Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Profile Photo Preview */}
          <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl bg-secondary-bg border border-border-subtle">
            <SmartAvatar src={avatar} name={name || 'New Member'} sizeClass="w-16 h-16" online />
            <div className="flex-1 min-w-[200px] flex flex-col gap-2">
              <div className="text-xs font-semibold text-main-text">Profile Photo Preview</div>
              <div className="flex flex-wrap items-center gap-2">
                {PRESET_AVATARS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setAvatar(preset.url)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      avatar === preset.url
                        ? 'bg-primary-soft border-border-active text-highlight'
                        : 'bg-card-bg border-border-subtle text-secondary-text hover:text-main-text'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-card-bg border border-border-subtle text-xs font-medium text-highlight hover:bg-surface-hover cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-secondary-text">Full Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aditya Mishra"
                className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-secondary-text">Username Handle</span>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@aditya.mishra"
                className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm font-mono text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-secondary-text">Short Bio</span>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Chai lover, cricket fan & Sahwajpur resident..."
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-secondary-text">Create Password</span>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 4 characters"
                className="w-full px-3.5 py-2.5 pr-11 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-secondary-text hover:text-main-text"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </label>

          {error && <p className="text-xs text-error">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account & Enter Sahwajpur</span>
          </button>
        </form>
      </div>
    </div>
  );
}
