import React, { useState } from 'react';
import { Cake, Send, X } from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

const WISH_PRESETS = [
  'Janamdin ki hardik shubhkamnayein! Hamesha khush raho 🎂❤️',
  'Happy Birthday! Party kab de rahe ho Sahwajpur Adda par? 🎉',
  'Wishing you a year full of chai, laughter, and hazaar yaadein!',
];

export function BirthdayWishModal() {
  const {
    members,
    birthdayModalMemberId,
    setBirthdayModalMemberId,
    sendBirthdayWish,
    wishedBirthdays,
  } = useCommunity();

  const member = members.find((m) => m.id === birthdayModalMemberId);
  const [message, setMessage] = useState(WISH_PRESETS[0]);

  if (!member) return null;

  const existingWish = wishedBirthdays[member.id];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    sendBirthdayWish(member.id, message.trim());
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-card-bg border border-border-subtle p-6 flex flex-col gap-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-highlight">
            <Cake className="w-5 h-5" />
            <h2 className="font-headline text-xl font-semibold text-main-text">
              Send Birthday Wish
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBirthdayModalMemberId(null)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-hover"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary-bg border border-border-subtle">
          <SmartAvatar src={member.avatar} name={member.name} sizeClass="w-12 h-12" />
          <div>
            <div className="text-sm font-semibold text-main-text">{member.name}</div>
            <div className="font-mono text-xs text-highlight">
              {member.handle} · {member.isBirthdayToday ? 'Today' : member.birthday}
            </div>
          </div>
        </div>

        {existingWish && (
          <div className="p-3 rounded-xl bg-success-soft border border-success/30 text-xs text-success">
            Already sent: &ldquo;{existingWish}&rdquo;
          </div>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-secondary-text">Quick Hinglish Wishes</span>
          <div className="flex flex-col gap-1.5">
            {WISH_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMessage(preset)}
                className={`text-left px-3 py-2 rounded-xl text-xs border transition-colors ${
                  message === preset
                    ? 'bg-primary-soft border-border-active text-highlight'
                    : 'bg-secondary-bg border-border-subtle text-secondary-text hover:text-main-text'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a personal birthday note..."
            className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent resize-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Send Wish</span>
          </button>
        </form>
      </div>
    </div>
  );
}
