import React, { useState } from 'react';
import { ImagePlus, MapPin, Plus, Send, Sparkles, X } from 'lucide-react';
import { PostCard } from '../components/PostCard';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';
import { ATTACHED_IMAGES } from '../data/seedData';
import { SceneKey } from '../types';

const POST_CATEGORIES = ['Chai & Adda', 'Photography', 'Cricket', 'Festivals', 'Music'];
const SCENE_PRESETS: { key: SceneKey; label: string; image?: string }[] = [
  { key: 'riverside', label: 'Riverside Cover', image: ATTACHED_IMAGES.riversideCover },
  { key: 'chai_night', label: 'Chai Night' },
  { key: 'cricket_stadium', label: 'Cricket Turf' },
  { key: 'lantern_fest', label: 'Lantern Fest' },
  { key: 'monsoon_jam', label: 'Terrace Jam' },
];

export function HomePage() {
  const { currentUser, posts, stories, createPost, setActiveStoryId, navigate } = useCommunity();
  const [postText, setPostText] = useState('');
  const [category, setCategory] = useState('Chai & Adda');
  const [location, setLocation] = useState('Sahwajpur Riverside');
  const [selectedScene, setSelectedScene] = useState<SceneKey | undefined>(undefined);
  const [uploadedImage, setUploadedImage] = useState<string | undefined>(undefined);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedImage(reader.result);
        setSelectedScene(undefined);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    createPost({
      text: postText,
      category,
      location,
      image: uploadedImage,
      sceneKey: selectedScene,
    });
    setPostText('');
    setUploadedImage(undefined);
    setSelectedScene(undefined);
    setShowAttachMenu(false);
  };

  const filteredPosts =
    activeFilter === 'All'
      ? posts
      : posts.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      {/* Page Title & Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Sahwajpur Feed
          </h1>
          <p className="text-sm text-secondary-text">
            Aaj ki taza yaadein, chai adda aur doston ke updates
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('founder')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-secondary-bg border border-border-subtle hover:border-border-active text-xs font-semibold text-highlight transition-colors whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Founder&apos;s Note</span>
        </button>
      </div>

      {/* Stories Strip */}
      <section aria-label="Community stories" className="flex items-center gap-3 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => navigate('stories')}
          className="shrink-0 w-24 h-32 rounded-2xl bg-card-bg border border-dashed border-border-active hover:bg-surface-hover p-2.5 flex flex-col items-center justify-center gap-2 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-primary-solid text-white flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-main-text text-center leading-tight">
            Add Story
          </span>
        </button>

        {stories.map((story) => (
          <button
            key={story.id}
            type="button"
            onClick={() => setActiveStoryId(story.id)}
            className="shrink-0 w-24 h-32 rounded-2xl overflow-hidden relative border border-border-subtle group text-left"
          >
            <SmartImage
              src={story.image}
              sceneKey={story.sceneKey}
              alt={story.authorName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            <div className="absolute top-2 left-2">
              <SmartAvatar
                src={story.authorAvatar}
                name={story.authorName}
                sizeClass="w-8 h-8"
                ringClass={
                  story.viewed
                    ? 'ring-2 ring-border-subtle'
                    : 'ring-2 ring-primary-accent'
                }
              />
            </div>
            <span className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold text-white truncate">
              {story.authorName.split(' ')[0]}
            </span>
          </button>
        ))}
      </section>

      {/* Create Post Composer */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col gap-4">
        <form onSubmit={handleCreatePost} className="flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <SmartAvatar src={currentUser.avatar} name={currentUser.name} online />
            <textarea
              rows={2}
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder={`Kya chal raha hai, ${currentUser.name.split(' ')[0]}? Share a Sahwajpur memory...`}
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text resize-none focus:outline-none focus:border-primary-accent"
            />
          </div>

          {(uploadedImage || selectedScene) && (
            <div className="relative rounded-xl overflow-hidden border border-border-subtle">
              <SmartImage
                src={uploadedImage}
                sceneKey={selectedScene}
                alt="Post attachment preview"
                className="w-full h-44 object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setUploadedImage(undefined);
                  setSelectedScene(undefined);
                }}
                aria-label="Remove attachment"
                className="absolute top-2 right-2 p-1.5 rounded-full bg-main-bg/80 text-white hover:bg-error transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {showAttachMenu && (
            <div className="p-3 rounded-xl bg-secondary-bg border border-border-subtle flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-secondary-text mr-1">Scene:</span>
                {SCENE_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => {
                      setSelectedScene(preset.key);
                      setUploadedImage(preset.image);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                      selectedScene === preset.key
                        ? 'bg-primary-soft border-border-active text-highlight'
                        : 'bg-card-bg border-border-subtle text-secondary-text hover:text-main-text'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-card-bg border border-border-subtle text-xs font-medium text-highlight hover:bg-surface-hover cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Photo</span>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card-bg border border-border-subtle text-xs">
                  <MapPin className="w-3.5 h-3.5 text-highlight shrink-0" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location"
                    className="bg-transparent text-main-text w-full focus:outline-none"
                  />
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-card-bg border border-border-subtle text-xs text-main-text focus:outline-none"
                >
                  {POST_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-subtle">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAttachMenu((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary-bg hover:bg-surface-hover border border-border-subtle text-xs font-semibold text-secondary-text hover:text-main-text transition-colors"
              >
                <ImagePlus className="w-4 h-4 text-highlight" />
                <span>Photo / Scene</span>
              </button>
              <span className="text-xs text-muted-text hidden sm:inline">
                {category} · {location}
              </span>
            </div>

            <button
              type="submit"
              disabled={!postText.trim()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-solid hover:bg-primary-accent disabled:opacity-45 disabled:pointer-events-none text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>Post Memory</span>
            </button>
          </div>
        </form>
      </section>

      {/* Feed Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['All', ...POST_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeFilter === cat
                ? 'bg-primary-soft text-highlight border border-border-active'
                : 'bg-secondary-bg text-secondary-text hover:text-main-text border border-border-subtle'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feed List */}
      <div className="flex flex-col gap-5">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-card-bg border border-border-subtle p-8 text-center flex flex-col items-center gap-2">
            <p className="text-sm font-semibold text-main-text">
              Is category mein abhi koi post nahi hai.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="text-xs font-semibold text-highlight hover:underline"
            >
              Show all posts
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}
