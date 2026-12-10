import React, { useState } from 'react';
import {
  Bell,
  BookOpen,
  Calendar,
  ChevronRight,
  Compass,
  Film,
  FolderOpen,
  Gamepad2,
  Home,
  Images,
  Menu,
  MessageCircle,
  Settings,
  Sparkles,
  Users,
  UsersRound,
  X,
} from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { PageId } from '../types';
import { SGMonogram, SmartAvatar } from './VisualMedia';

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    currentPage,
    currentUser,
    members,
    events,
    navigate,
    unreadMessagesCount,
    unreadNotificationsCount,
    pendingRequestsCount,
    openDirectChat,
    setBirthdayModalMemberId,
    wishedBirthdays,
  } = useCommunity();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'friends', label: 'Friends', icon: Users, badge: pendingRequestsCount },
    { id: 'messages', label: 'Messages', icon: MessageCircle, badge: unreadMessagesCount },
    { id: 'groups', label: 'Groups', icon: UsersRound },
    { id: 'stories', label: 'Stories', icon: BookOpen },
    { id: 'reels', label: 'Reels', icon: Film },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'games', label: 'Games Zone', icon: Gamepad2 },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'files', label: 'Files', icon: FolderOpen },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadNotificationsCount,
    },
    { id: 'founder', label: 'Founder', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const mobileTabs: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'messages', label: 'Chats', icon: MessageCircle },
    { id: 'reels', label: 'Reels', icon: Film },
    { id: 'profile', label: 'Profile', icon: Users },
  ];

  const onlineFriends = members.filter((m) => m.id !== currentUser.id && m.isFriend && m.online);
  const birthdayMembers = members.filter((m) => m.birthday);

  const handleNavClick = (id: PageId) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen max-w-[1440px] mx-auto flex flex-col lg:flex-row bg-main-bg text-main-text">
      {/* MOBILE STICKY HEADER (<= 52px height to stay well within 15% cap) */}
      <header className="lg:hidden sticky top-0 z-30 h-[52px] bg-secondary-bg/95 backdrop-blur-md border-b border-border-subtle px-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 min-w-0"
        >
          <SGMonogram size={30} />
          <span className="font-headline text-lg font-bold tracking-tight text-main-text whitespace-nowrap">
            SAHWAJPUR GROUP
          </span>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('notifications')}
            aria-label="Notifications"
            className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-hover transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary-accent" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-secondary-text hover:text-main-text hover:bg-surface-hover transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex">
          <div className="w-72 max-w-[85vw] bg-secondary-bg border-r border-border-subtle h-full flex flex-col justify-between p-4 overflow-y-auto">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <SGMonogram size={34} />
                  <div className="flex flex-col">
                    <span className="font-headline text-base font-bold text-main-text">
                      SAHWAJPUR
                    </span>
                    <span className="text-xs text-highlight">Hazaar Yaadein ❤️</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-secondary-text hover:text-main-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-primary-soft text-highlight border border-border-active'
                          : 'text-secondary-text hover:bg-surface-hover hover:text-main-text'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      {item.badge && item.badge > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-primary-solid text-white text-xs tabular-nums">
                          {item.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('profile')}
              className="mt-4 flex items-center gap-3 p-2.5 rounded-xl bg-primary-soft border border-border-active text-left"
            >
              <SmartAvatar src={currentUser.avatar} name={currentUser.name} online={currentUser.online} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-main-text truncate">{currentUser.name}</div>
                <div className="font-mono text-xs text-highlight truncate">{currentUser.handle}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-highlight shrink-0" />
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* LEFT SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-secondary-bg border-r border-border-subtle h-screen sticky top-0 flex-col justify-between p-4 overflow-y-auto">
        <div className="flex flex-col gap-5">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 px-2 py-1 text-left rounded-xl hover:bg-surface-hover/50 transition-colors"
          >
            <SGMonogram size={36} />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-base font-bold tracking-tight text-main-text whitespace-nowrap">
                SAHWAJPUR
              </span>
              <span className="text-xs font-medium text-highlight whitespace-nowrap">
                Hazaar Yaadein ❤️
              </span>
            </div>
          </button>

          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[14px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-primary-soft text-highlight border border-border-active'
                      : 'text-secondary-text hover:bg-surface-hover hover:text-main-text border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="px-2 py-0.5 rounded-full bg-primary-solid text-white text-xs font-semibold tabular-nums shrink-0">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('profile')}
            className={`w-full flex items-center gap-2.5 p-2.5 rounded-xl border transition-colors text-left ${
              currentPage === 'profile'
                ? 'bg-primary-soft border-border-active'
                : 'bg-card-bg border-border-subtle hover:bg-surface-hover'
            }`}
          >
            <SmartAvatar
              src={currentUser.avatar}
              name={currentUser.name}
              online={currentUser.online}
            />
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-sm font-semibold text-main-text truncate">
                {currentUser.name}
              </span>
              <span className="font-mono text-xs text-highlight truncate">
                {currentUser.handle}
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-highlight shrink-0" />
          </button>

          <div className="px-2 flex items-center justify-between text-[11px] text-muted-text">
            <button
              type="button"
              onClick={() => handleNavClick('founder')}
              className="hover:text-highlight transition-colors"
            >
              Founder: Rohan Singh
            </button>
            <span aria-hidden="true">·</span>
            <span>Sahwajpur</span>
          </div>
        </div>
      </aside>

      {/* MAIN CENTER VIEWPORT */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-8 flex flex-col gap-6">
        <div className="flex-1">{children}</div>

        <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text">
          <span>SAHWAJPUR GROUP · Ek Community, Hazaar Yaadein ❤️</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('founder')}
              className="text-secondary-text hover:text-highlight transition-colors"
            >
              Meet Founder (Rohan Singh)
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleNavClick('events')}
              className="text-secondary-text hover:text-highlight transition-colors"
            >
              Events
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleNavClick('settings')}
              className="text-secondary-text hover:text-highlight transition-colors"
            >
              Privacy & Settings
            </button>
          </div>
        </footer>
      </main>

      {/* RIGHT COMMUNITY RAIL (Desktop XL, visible on Home & Community Discovery pages) */}
      {['home', 'explore', 'friends', 'events', 'notifications'].includes(currentPage) && (
        <aside className="hidden xl:flex w-80 shrink-0 border-l border-border-subtle bg-secondary-bg/40 p-5 flex-col gap-6 h-screen sticky top-0 overflow-y-auto">
          {/* Online Friends */}
          <section className="rounded-2xl bg-card-bg border border-border-subtle p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-sm font-semibold text-main-text">
                Online Friends
              </h2>
              <span className="font-mono text-xs text-success tabular-nums">
                {onlineFriends.length} active
              </span>
            </div>
            <div className="flex flex-col gap-1">
              {onlineFriends.map((friend) => (
                <button
                  key={friend.id}
                  type="button"
                  onClick={() => openDirectChat(friend.id)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-hover transition-colors text-left"
                >
                  <SmartAvatar
                    src={friend.avatar}
                    name={friend.name}
                    sizeClass="w-9 h-9"
                    online={friend.online}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-main-text truncate">{friend.name}</div>
                    <div className="font-mono text-[11px] text-secondary-text truncate">
                      {friend.location}
                    </div>
                  </div>
                  <MessageCircle className="w-4 h-4 text-secondary-text shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* Birthdays */}
          <section className="rounded-2xl bg-card-bg border border-border-subtle p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-sm font-semibold text-main-text">Birthdays</h2>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="text-xs font-medium text-highlight hover:underline"
              >
                View all
              </button>
            </div>
            <div className="flex flex-col gap-2.5">
              {birthdayMembers.map((m) => {
                const wished = Boolean(wishedBirthdays[m.id]);
                return (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-xl bg-secondary-bg/70 border border-border-subtle"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <SmartAvatar src={m.avatar} name={m.name} sizeClass="w-8 h-8" />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-main-text truncate">{m.name}</div>
                        <div className="text-[11px] text-secondary-text">
                          {m.isBirthdayToday ? 'Birthday Today 🎂' : m.birthday}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBirthdayModalMemberId(m.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        wished
                          ? 'bg-success-soft text-success border border-success/30'
                          : 'bg-primary-solid text-white hover:bg-primary-accent'
                      }`}
                    >
                      {wished ? 'Wished ✓' : 'Wish'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Upcoming Meetup Highlight */}
          {events[0] && (
            <section className="rounded-2xl bg-card-bg border border-border-subtle p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-sm font-semibold text-main-text">Next Meetup</h2>
                <span className="font-mono text-xs text-highlight">{events[0].date}</span>
              </div>
              <div className="text-sm font-semibold text-main-text leading-snug">
                {events[0].title}
              </div>
              <div className="text-xs text-secondary-text">
                {events[0].location} · {events[0].goingCount} going
              </div>
              <button
                type="button"
                onClick={() => navigate('events')}
                className="w-full py-2 px-3 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-xs font-semibold text-main-text transition-colors"
              >
                Open Events & RSVP
              </button>
            </section>
          )}
        </aside>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR (<= 56px height) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-secondary-bg/95 backdrop-blur-md border-t border-border-subtle grid grid-cols-5 items-center"
      >
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const active = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleNavClick(tab.id)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors ${
                active ? 'text-highlight' : 'text-secondary-text hover:text-main-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
