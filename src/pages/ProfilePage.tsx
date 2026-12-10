import React, { useState } from 'react';
import { Check, Edit3, MessageCircle, Play, UserCheck, UserPlus } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

type ProfileTab = 'posts' | 'photos' | 'videos' | 'friends';

export function ProfilePage() {
  const {
    currentUser,
    selectedProfileId,
    members,
    posts,
    gallery,
    reels,
    toggleFriendRequest,
    openDirectChat,
    updateProfile,
    navigate,
  } = useCommunity();

  const [tab, setTab] = useState<ProfileTab>('posts');
  const [editingBio, setEditingBio] = useState(false);

  const member = members.find((m) => m.id === selectedProfileId) ?? currentUser;
  const isOwnProfile = member.id === currentUser.id;
  const [bioDraft, setBioDraft] = useState(member.bio);

  const userPosts = posts.filter((p) => p.authorId === member.id);
  const friendsPreview = members.filter((m) => m.id !== member.id && m.isFriend).slice(0, 4);
  const memberPhotos = gallery.filter(
    (g) => g.photographer === member.name || isOwnProfile
  );
  const memberReels = reels.filter((r) => r.authorId === member.id || isOwnProfile);

  const handleSaveBio = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ bio: bioDraft });
    setEditingBio(false);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      {/* Cover & Profile Header Card (matching attached code_7c36837f.html) */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-lg">
        <div className="relative h-48 sm:h-56 w-full">
          <SmartImage
            src={member.coverImage}
            sceneKey={member.coverScene || 'riverside'}
            alt={`${member.name} cover`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-5 sm:px-6 pb-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-4 -mt-12 relative z-10">
            <div className="flex items-end gap-4">
              <SmartAvatar
                src={member.avatar}
                name={member.name}
                sizeClass="w-24 h-24 sm:w-28 sm:h-28"
                ringClass="border-4 border-card-bg shadow-xl"
              />
              <div className="flex flex-col pb-1">
                <h1 className="font-headline text-2xl font-semibold text-main-text">
                  {member.name}
                </h1>
                <span className="font-mono text-xs text-highlight">{member.handle}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isOwnProfile ? (
                <button
                  type="button"
                  onClick={() => {
                    setBioDraft(member.bio);
                    setEditingBio((v) => !v);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Bio</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleFriendRequest(member.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    member.isFriend
                      ? 'bg-primary-soft border border-border-active text-highlight'
                      : member.requestStatus === 'sent'
                      ? 'bg-secondary-bg border border-border-active text-highlight'
                      : 'bg-primary-solid hover:bg-primary-accent text-white'
                  }`}
                >
                  {member.isFriend ? (
                    <>
                      <UserCheck className="w-4 h-4" />
                      <span>Friends</span>
                    </>
                  ) : member.requestStatus === 'sent' ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Requested</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4" />
                      <span>Add Friend</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  isOwnProfile ? navigate('messages') : openDirectChat(member.id)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-main-text text-sm font-semibold hover:bg-surface-hover transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message</span>
              </button>
            </div>
          </div>

          {editingBio ? (
            <form onSubmit={handleSaveBio} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={bioDraft}
                onChange={(e) => setBioDraft(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-primary-solid text-white text-xs font-semibold"
              >
                Save Bio
              </button>
            </form>
          ) : (
            <p className="font-body text-[15px] text-secondary-text max-w-prose">
              {member.bio}
            </p>
          )}

          {/* Profile Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border-subtle">
            <div className="flex flex-col">
              <span className="font-headline text-xl font-semibold text-main-text tabular-nums">
                {member.postsCount}
              </span>
              <span className="text-xs font-medium text-secondary-text">Posts</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-xl font-semibold text-main-text tabular-nums">
                {member.friendsCount}
              </span>
              <span className="text-xs font-medium text-secondary-text">Friends</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-xl font-semibold text-main-text tabular-nums">
                {member.photosCount}
              </span>
              <span className="text-xs font-medium text-secondary-text">Photos</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-xl font-semibold text-main-text tabular-nums">
                {member.eventsHosted}
              </span>
              <span className="text-xs font-medium text-secondary-text">Events Hosted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Bar */}
      <nav
        aria-label="Profile sections"
        className="flex items-center gap-2 border-b border-border-subtle pb-2 overflow-x-auto"
      >
        {(
          [
            { id: 'posts', label: 'Posts' },
            { id: 'photos', label: 'Photos' },
            { id: 'videos', label: 'Videos' },
            { id: 'friends', label: 'Friends' },
          ] as { id: ProfileTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
              tab === item.id
                ? 'bg-primary-soft text-highlight'
                : 'text-secondary-text hover:bg-surface-hover hover:text-main-text'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Two-Column Profile Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Friends Preview */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <section className="rounded-2xl bg-card-bg border border-border-subtle p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-base font-semibold text-main-text">Friends</h2>
              <button
                type="button"
                onClick={() => navigate('friends')}
                className="text-xs font-medium text-highlight hover:underline tabular-nums"
              >
                See all {member.friendsCount}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {friendsPreview.map((friend) => (
                <button
                  key={friend.id}
                  type="button"
                  onClick={() => navigate('profile', { profileId: friend.id })}
                  className="flex flex-col gap-1.5 p-1.5 rounded-xl hover:bg-surface-hover text-left transition-colors"
                >
                  <div className="w-full h-24 rounded-lg overflow-hidden bg-secondary-bg">
                    {friend.avatar ? (
                      <img
                        src={friend.avatar}
                        alt={friend.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-solid to-secondary-accent font-headline text-xl font-bold text-white">
                        {friend.name[0]}
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-medium text-main-text truncate">{friend.name}</span>
                </button>
              ))}
            </div>
          </section>
        </aside>

        {/* Right: Active Tab Content */}
        <section className="lg:col-span-8 flex flex-col gap-5">
          {tab === 'posts' && (
            <>
              {userPosts.length === 0 ? (
                <div className="rounded-2xl bg-card-bg border border-border-subtle p-8 text-center text-sm text-secondary-text">
                  No posts shared yet by {member.name}.
                </div>
              ) : (
                userPosts.map((post) => <PostCard key={post.id} post={post} />)
              )}
            </>
          )}

          {tab === 'photos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {memberPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden"
                >
                  <SmartImage
                    src={photo.image}
                    sceneKey={photo.sceneKey}
                    alt={photo.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-main-text truncate">{photo.title}</span>
                    <span className="text-muted-text shrink-0">{photo.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'videos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {memberReels.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => navigate('reels')}
                  className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden text-left group hover:border-border-active transition-colors"
                >
                  <div className="relative h-48">
                    <SmartImage
                      src={reel.image}
                      sceneKey={reel.sceneKey}
                      alt={reel.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-primary-solid/90 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Play className="w-5 h-5 fill-current" />
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5">
                    <div className="text-sm font-semibold text-main-text truncate">{reel.title}</div>
                    <div className="text-xs text-secondary-text mt-0.5 tabular-nums">
                      {reel.duration} · {reel.likes} likes
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {tab === 'friends' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {members
                .filter((m) => m.id !== member.id && m.isFriend)
                .map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => navigate('profile', { profileId: f.id })}
                    className="flex items-center gap-3 p-3.5 rounded-2xl bg-card-bg border border-border-subtle hover:border-border-active text-left transition-colors"
                  >
                    <SmartAvatar src={f.avatar} name={f.name} online={f.online} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-main-text truncate">{f.name}</div>
                      <div className="font-mono text-xs text-highlight truncate">{f.handle}</div>
                    </div>
                  </button>
                ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
