import React, { useState } from 'react';
import { Check, MessageCircle, Search, UserPlus, X } from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

type FriendTab = 'all' | 'requests' | 'suggested';

export function FriendsPage() {
  const {
    currentUser,
    members,
    acceptFriendRequest,
    declineFriendRequest,
    toggleFriendRequest,
    openDirectChat,
    navigate,
  } = useCommunity();

  const [tab, setTab] = useState<FriendTab>('all');
  const [search, setSearch] = useState('');

  const others = members.filter((m) => m.id !== currentUser.id);
  const allFriends = others.filter((m) => m.isFriend);
  const requests = others.filter((m) => !m.isFriend && m.requestStatus === 'incoming');
  const suggested = others.filter((m) => !m.isFriend && m.requestStatus !== 'incoming');

  const q = search.trim().toLowerCase();
  const filterBySearch = <T extends { name: string; handle: string; location: string }>(list: T[]) =>
    !q
      ? list
      : list.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.handle.toLowerCase().includes(q) ||
            m.location.toLowerCase().includes(q)
        );

  const visibleList =
    tab === 'all'
      ? filterBySearch(allFriends)
      : tab === 'requests'
      ? filterBySearch(requests)
      : filterBySearch(suggested);

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Friends & Circle
          </h1>
          <p className="text-sm text-secondary-text">
            Sahwajpur ke dost, pending requests aur naye neighbors
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-secondary-text absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter friends..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-card-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border-subtle pb-3 overflow-x-auto">
        <button
          type="button"
          onClick={() => setTab('all')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            tab === 'all'
              ? 'bg-primary-soft text-highlight border border-border-active'
              : 'text-secondary-text hover:bg-surface-hover hover:text-main-text'
          }`}
        >
          All Friends ({allFriends.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('requests')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            tab === 'requests'
              ? 'bg-primary-soft text-highlight border border-border-active'
              : 'text-secondary-text hover:bg-surface-hover hover:text-main-text'
          }`}
        >
          <span>Friend Requests</span>
          {requests.length > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-primary-solid text-white text-xs tabular-nums">
              {requests.length}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setTab('suggested')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
            tab === 'suggested'
              ? 'bg-primary-soft text-highlight border border-border-active'
              : 'text-secondary-text hover:bg-surface-hover hover:text-main-text'
          }`}
        >
          Suggested ({suggested.length})
        </button>
      </div>

      {/* Cards Grid */}
      {visibleList.length === 0 ? (
        <div className="rounded-2xl bg-card-bg border border-border-subtle p-10 text-center flex flex-col items-center gap-2">
          <p className="text-sm font-semibold text-main-text">
            {tab === 'requests'
              ? 'Koi pending friend request nahi hai.'
              : 'Is list mein koi member nahi mila.'}
          </p>
          {tab !== 'suggested' && (
            <button
              type="button"
              onClick={() => setTab('suggested')}
              className="text-xs font-semibold text-highlight hover:underline"
            >
              Browse Suggested Friends
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleList.map((member) => (
            <article
              key={member.id}
              className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('profile', { profileId: member.id })}
                  className="shrink-0"
                >
                  <SmartAvatar
                    src={member.avatar}
                    name={member.name}
                    sizeClass="w-14 h-14"
                    online={member.online}
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => navigate('profile', { profileId: member.id })}
                    className="text-left group"
                  >
                    <h2 className="font-title text-base font-semibold text-main-text group-hover:text-highlight transition-colors truncate">
                      {member.name}
                    </h2>
                    <div className="font-mono text-xs text-highlight truncate">{member.handle}</div>
                  </button>
                  <p className="text-xs text-secondary-text mt-1 line-clamp-2">{member.bio}</p>
                  <div className="text-xs text-muted-text mt-1.5 tabular-nums">
                    {member.location} · {member.mutualFriends} mutual friends
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-border-subtle">
                {tab === 'requests' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => acceptFriendRequest(member.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-xs font-semibold transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Accept</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => declineFriendRequest(member.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-secondary-text hover:text-main-text text-xs font-semibold transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>Decline</span>
                    </button>
                  </>
                ) : member.isFriend ? (
                  <>
                    <button
                      type="button"
                      onClick={() => openDirectChat(member.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Message</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('profile', { profileId: member.id })}
                      className="py-2 px-3 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-xs font-semibold text-main-text transition-colors"
                    >
                      View Profile
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleFriendRequest(member.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold transition-colors ${
                        member.requestStatus === 'sent'
                          ? 'bg-primary-soft border border-border-active text-highlight'
                          : 'bg-primary-solid hover:bg-primary-accent text-white'
                      }`}
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>
                        {member.requestStatus === 'sent' ? 'Request Sent' : 'Add Friend'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('profile', { profileId: member.id })}
                      className="py-2 px-3 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-xs font-semibold text-main-text transition-colors"
                    >
                      Profile
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
