import React, { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

type NotifFilter = 'all' | 'interactions' | 'requests' | 'events';

export function NotificationsPage() {
  const { notifications, markAllNotificationsRead, markNotificationRead, navigate } =
    useCommunity();
  const [filter, setFilter] = useState<NotifFilter>('all');

  const filtered = notifications.filter((n) => {
    if (filter === 'all') return true;
    if (filter === 'interactions') return n.type === 'like' || n.type === 'comment' || n.type === 'mention';
    if (filter === 'requests') return n.type === 'friend';
    return n.type === 'event';
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Notifications
          </h1>
          <p className="text-sm text-secondary-text tabular-nums">
            {unreadCount} unread community updates
          </p>
        </div>
        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-xs font-semibold text-main-text transition-colors"
        >
          <CheckCheck className="w-4 h-4 text-highlight" />
          <span>Mark all read</span>
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', label: 'All' },
            { id: 'interactions', label: 'Likes & Comments' },
            { id: 'requests', label: 'Requests' },
            { id: 'events', label: 'Events' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${
              filter === tab.id
                ? 'bg-primary-solid text-white'
                : 'bg-card-bg border border-border-subtle text-secondary-text hover:text-main-text'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-card-bg border border-border-subtle divide-y divide-border-subtle">
        {filtered.length === 0 ? (
          <div className="p-10 text-center flex flex-col items-center gap-2 text-secondary-text text-sm">
            <Bell className="w-6 h-6 text-muted-text" />
            <span>Is filter mein koi notification nahi hai.</span>
          </div>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                markNotificationRead(item.id);
                navigate(item.targetPage);
              }}
              className={`w-full p-4 flex items-start justify-between gap-4 text-left hover:bg-surface-hover/60 transition-colors ${
                !item.read ? 'bg-primary-soft/25' : ''
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <SmartAvatar src={item.actorAvatar} name={item.actorName} />
                <div className="min-w-0">
                  <p className="text-sm text-main-text leading-snug">
                    <span className="font-semibold">{item.actorName}</span>{' '}
                    <span className="text-secondary-text">{item.text}</span>
                  </p>
                  <span className="font-mono text-xs text-muted-text mt-1 inline-block tabular-nums">
                    {item.timestamp}
                  </span>
                </div>
              </div>
              {!item.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-primary-accent shrink-0 mt-2" />
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
