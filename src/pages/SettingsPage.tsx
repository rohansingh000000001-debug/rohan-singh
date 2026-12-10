import React, { useState } from 'react';
import { LogOut, RotateCcw, Save } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 border-b border-border-subtle last:border-b-0">
      <div>
        <div className="text-sm font-semibold text-main-text">{label}</div>
        <div className="text-xs text-secondary-text mt-0.5">{description}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
          checked ? 'bg-primary-solid' : 'bg-secondary-bg border border-border-subtle'
        }`}
      >
        <span
          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsPage() {
  const { currentUser, settings, updateSettings, updateProfile, resetDemoData, logout } =
    useCommunity();

  const [name, setName] = useState(currentUser.name);
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, location, bio });
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
          Settings & Privacy
        </h1>
        <p className="text-sm text-secondary-text">
          Manage your Sahwajpur profile, privacy preferences, and notifications
        </p>
      </div>

      {/* Account Profile */}
      <form
        onSubmit={handleSaveProfile}
        className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6 flex flex-col gap-4"
      >
        <h2 className="font-title text-base font-semibold text-main-text">Profile Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-secondary-text">Display Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-secondary-text">Neighborhood</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-secondary-text">Bio</span>
          <textarea
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent resize-none"
          />
        </label>
        <button
          type="submit"
          className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Profile</span>
        </button>
      </form>

      {/* Privacy Controls */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6">
        <h2 className="font-title text-base font-semibold text-main-text mb-2">
          Privacy Controls
        </h2>
        <ToggleRow
          label="Public Community Profile"
          description="Allow Sahwajpur Group members outside your friends list to view your posts"
          checked={settings.profilePublic}
          onChange={(v) => updateSettings({ profilePublic: v })}
        />
        <ToggleRow
          label="Show Online Status"
          description="Display green online indicator to friends in chat and community rail"
          checked={settings.showOnlineStatus}
          onChange={(v) => updateSettings({ showOnlineStatus: v })}
        />
        <ToggleRow
          label="Require Tag Approval"
          description="Review posts and photos before they appear on your profile timeline"
          checked={settings.requireTagApproval}
          onChange={(v) => updateSettings({ requireTagApproval: v })}
        />
      </section>

      {/* Notification Preferences */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6">
        <h2 className="font-title text-base font-semibold text-main-text mb-2">
          Notification Preferences
        </h2>
        <ToggleRow
          label="Activity Alerts"
          description="Receive updates for likes, comments, and new friend requests"
          checked={settings.pushNotifications}
          onChange={(v) => updateSettings({ pushNotifications: v })}
        />
        <ToggleRow
          label="Birthday Reminders"
          description="Get reminded when Sahwajpur friends celebrate their birthdays"
          checked={settings.birthdayReminders}
          onChange={(v) => updateSettings({ birthdayReminders: v })}
        />
        <ToggleRow
          label="Group Channel Mentions"
          description="Notify when someone tags you in Sahwajpur Adda or Cricket League XI"
          checked={settings.groupMentions}
          onChange={(v) => updateSettings({ groupMentions: v })}
        />
      </section>

      {/* Account Actions */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-title text-base font-semibold text-main-text">Session & Data</h2>
          <p className="text-xs text-secondary-text">
            Switch accounts via Login/Signup or restore initial community demo data
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-xs font-semibold text-main-text transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-warning" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-error-soft border border-error/40 text-error hover:bg-error hover:text-white text-xs font-semibold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>
    </div>
  );
}
