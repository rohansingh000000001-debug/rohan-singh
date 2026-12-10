import React, { useState } from 'react';
import { Eye, Plus } from 'lucide-react';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';
import { SceneKey } from '../types';

export function StoriesPage() {
  const { stories, setActiveStoryId, addStory } = useCommunity();
  const [caption, setCaption] = useState('');
  const [sceneKey, setSceneKey] = useState<SceneKey>('riverside');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;
    addStory(caption, sceneKey);
    setCaption('');
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
          24-Hour Stories
        </h1>
        <p className="text-sm text-secondary-text">
          Aaj ke chhote-chhote pal — tap any story card to open the interactive viewer
        </p>
      </div>

      {/* Add Story Composer */}
      <form
        onSubmit={handlePublish}
        className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Share a quick 24-hour story update..."
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
        />
        <select
          value={sceneKey}
          onChange={(e) => setSceneKey(e.target.value as SceneKey)}
          className="px-3 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-xs text-main-text focus:outline-none"
        >
          <option value="riverside">Riverside Ghat</option>
          <option value="chai_night">Chai Adda</option>
          <option value="cricket_stadium">Cricket Turf</option>
          <option value="lantern_fest">Lantern Fest</option>
          <option value="monsoon_jam">Terrace Jam</option>
        </select>
        <button
          type="submit"
          disabled={!caption.trim()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent disabled:opacity-45 text-white text-sm font-semibold whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Story</span>
        </button>
      </form>

      {/* Stories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {stories.map((story) => (
          <button
            key={story.id}
            type="button"
            onClick={() => setActiveStoryId(story.id)}
            className="group relative h-72 rounded-2xl overflow-hidden border border-border-subtle hover:border-primary-accent text-left transition-colors"
          >
            <SmartImage
              src={story.image}
              sceneKey={story.sceneKey}
              alt={story.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40" />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
              <SmartAvatar
                src={story.authorAvatar}
                name={story.authorName}
                sizeClass="w-9 h-9"
                ringClass={story.viewed ? 'ring-2 ring-border-subtle' : 'ring-2 ring-primary-accent'}
              />
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-white/80 bg-black/45 px-2 py-0.5 rounded-md">
                <Eye className="w-3 h-3" />
                {story.viewed ? 'Seen' : 'New'}
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="text-sm font-semibold text-white truncate">{story.authorName}</div>
              <p className="text-xs text-white/80 line-clamp-2 mt-0.5">{story.caption}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
