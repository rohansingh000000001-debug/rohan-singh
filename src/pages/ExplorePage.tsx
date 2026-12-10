import React, { useState } from 'react';
import { Film, Heart, Search, X } from 'lucide-react';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

const CATEGORIES = ['All', 'Chai & Adda', 'Cricket', 'Photography', 'Festivals', 'Music', 'Food'];

export function ExplorePage() {
  const { posts, reels, gallery, members, navigate, toggleGalleryLike } = useCommunity();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [previewId, setPreviewId] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const matchingMembers = q
    ? members.filter(
        (m) => m.name.toLowerCase().includes(q) || m.handle.toLowerCase().includes(q)
      )
    : [];

  const exploreItems = [
    ...gallery.map((g) => ({
      id: g.id,
      kind: 'Photo' as const,
      title: g.title,
      author: g.photographer,
      category:
        g.album === 'Cricket Finals'
          ? 'Cricket'
          : g.album === 'Chai Spots'
          ? 'Chai & Adda'
          : g.album === 'Festivals & Lights'
          ? 'Festivals'
          : 'Photography',
      likes: g.likes,
      likedByMe: g.likedByMe,
      image: g.image,
      sceneKey: g.sceneKey,
      isGallery: true,
    })),
    ...reels.map((r) => ({
      id: r.id,
      kind: 'Reel' as const,
      title: r.title,
      author: r.authorName,
      category: r.category,
      likes: r.likes,
      likedByMe: r.likedByMe,
      image: r.image,
      sceneKey: r.sceneKey,
      isGallery: false,
    })),
    ...posts
      .filter((p) => p.image || p.sceneKey)
      .map((p) => ({
        id: p.id,
        kind: 'Post' as const,
        title: p.text.slice(0, 68) + (p.text.length > 68 ? '...' : ''),
        author: p.authorName,
        category: p.category,
        likes: p.likes,
        likedByMe: p.likedByMe,
        image: p.image,
        sceneKey: p.sceneKey,
        isGallery: false,
      })),
  ].filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const matchesQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const activePreview = exploreItems.find((i) => i.id === previewId);

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Explore Sahwajpur
          </h1>
          <p className="text-sm text-secondary-text">
            Trending chai spots, riverside photography, reels aur community creators
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-secondary-text absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search people, reels, photos, or #topics..."
            className="w-full pl-10 pr-10 py-3 rounded-xl bg-card-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-secondary-text hover:text-main-text"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? 'bg-primary-solid text-white'
                  : 'bg-card-bg border border-border-subtle text-secondary-text hover:text-main-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Matching People when searching */}
      {matchingMembers.length > 0 && (
        <section className="rounded-2xl bg-card-bg border border-border-subtle p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-main-text">People in Sahwajpur</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {matchingMembers.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => navigate('profile', { profileId: m.id })}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary-bg border border-border-subtle hover:border-border-active text-left transition-colors"
              >
                <SmartAvatar src={m.avatar} name={m.name} online={m.online} />
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-main-text truncate">{m.name}</div>
                  <div className="font-mono text-xs text-highlight truncate">{m.handle}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Trending Grid */}
      {exploreItems.length === 0 ? (
        <div className="rounded-2xl bg-card-bg border border-border-subtle p-10 text-center flex flex-col items-center gap-2">
          <p className="text-sm font-semibold text-main-text">No matching posts or media found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="text-xs font-semibold text-highlight hover:underline"
          >
            Reset search & filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {exploreItems.map((item) => (
            <button
              key={`${item.kind}-${item.id}`}
              type="button"
              onClick={() => setPreviewId(item.id)}
              className="group rounded-2xl bg-card-bg border border-border-subtle overflow-hidden text-left hover:border-border-active transition-colors flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <SmartImage
                  src={item.image}
                  sceneKey={item.sceneKey}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                {item.kind === 'Reel' && (
                  <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-main-bg/75 text-white">
                    <Film className="w-4 h-4" />
                  </span>
                )}
              </div>
              <div className="p-4 flex flex-col gap-1.5 flex-1 justify-between">
                <div className="text-sm font-semibold text-main-text line-clamp-2">
                  {item.title}
                </div>
                <div className="flex items-center justify-between text-xs text-secondary-text pt-2">
                  <span>
                    {item.author} · {item.kind}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-highlight">
                    <Heart className={`w-3.5 h-3.5 ${item.likedByMe ? 'fill-current' : ''}`} />
                    {item.likes}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {activePreview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-2xl">
            <div className="relative h-72 w-full">
              <SmartImage
                src={activePreview.image}
                sceneKey={activePreview.sceneKey}
                alt={activePreview.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 p-2 rounded-full bg-main-bg/80 text-white hover:bg-surface-hover"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-3">
              <div className="text-xs text-highlight font-medium">
                {activePreview.kind} · {activePreview.category} · {activePreview.author}
              </div>
              <h3 className="font-headline text-xl font-semibold text-main-text">
                {activePreview.title}
              </h3>
              <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
                <span className="text-sm text-secondary-text tabular-nums">
                  {activePreview.likes} likes
                </span>
                <div className="flex items-center gap-2">
                  {activePreview.isGallery && (
                    <button
                      type="button"
                      onClick={() => toggleGalleryLike(activePreview.id)}
                      className="px-3.5 py-2 rounded-xl bg-primary-solid text-white text-xs font-semibold"
                    >
                      {activePreview.likedByMe ? 'Liked ❤️' : 'Like Photo'}
                    </button>
                  )}
                  {activePreview.kind === 'Reel' && (
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewId(null);
                        navigate('reels');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-primary-solid text-white text-xs font-semibold"
                    >
                      Open in Reels
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
