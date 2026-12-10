import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Send, X } from 'lucide-react';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

export function StoryViewerModal() {
  const {
    stories,
    activeStoryId,
    setActiveStoryId,
    markStoryViewed,
    openDirectChat,
    sendMessage,
    threads,
    showToast,
  } = useCommunity();

  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reply, setReply] = useState('');

  const currentIndex = stories.findIndex((s) => s.id === activeStoryId);
  const activeStory = currentIndex >= 0 ? stories[currentIndex] : null;

  useEffect(() => {
    if (!activeStory) return;
    markStoryViewed(activeStory.id);
    setProgress(0);
  }, [activeStory?.id]);

  useEffect(() => {
    if (!activeStory || paused) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < stories.length - 1) {
            setActiveStoryId(stories[currentIndex + 1].id);
          } else {
            setActiveStoryId(null);
          }
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [activeStory, paused, currentIndex, stories]);

  if (!activeStory) return null;

  const handlePrev = () => {
    if (currentIndex > 0) setActiveStoryId(stories[currentIndex - 1].id);
  };

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setActiveStoryId(stories[currentIndex + 1].id);
    } else {
      setActiveStoryId(null);
    }
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    const direct = threads.find((t) => t.memberId === activeStory.authorId);
    if (direct) {
      sendMessage(direct.id, `Replied to your story: "${reply.trim()}"`);
    }
    setReply('');
    showToast(`Reply sent to ${activeStory.authorName}!`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-md h-[82vh] max-h-[720px] rounded-2xl bg-card-bg border border-border-subtle overflow-hidden flex flex-col shadow-2xl">
        {/* Progress Bars */}
        <div className="absolute top-3 left-3 right-3 z-20 flex items-center gap-1.5">
          {stories.map((st, idx) => (
            <div key={st.id} className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden">
              <div
                style={{
                  width:
                    idx < currentIndex
                      ? '100%'
                      : idx === currentIndex
                      ? `${progress}%`
                      : '0%',
                }}
                className="h-full bg-white transition-all duration-100"
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-6 left-3 right-3 z-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <SmartAvatar
              src={activeStory.authorAvatar}
              name={activeStory.authorName}
              sizeClass="w-9 h-9"
            />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">
                {activeStory.authorName}
              </div>
              <div className="font-mono text-[11px] text-white/75">{activeStory.timestamp}</div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume story' : 'Pause story'}
              className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveStoryId(null)}
              aria-label="Close story viewer"
              className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual Media */}
        <div className="relative flex-1 overflow-hidden">
          <SmartImage
            src={activeStory.image}
            sceneKey={activeStory.sceneKey}
            alt={activeStory.caption}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />

          {currentIndex > 0 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous story"
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/70"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next story"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/45 text-white hover:bg-black/70"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-sm text-white font-medium leading-relaxed">
            {activeStory.caption}
          </div>
        </div>

        {/* Reply Footer */}
        <form
          onSubmit={handleReply}
          className="p-3 bg-secondary-bg border-t border-border-subtle flex items-center gap-2"
        >
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder={`Reply to ${activeStory.authorName.split(' ')[0]}...`}
            className="flex-1 px-3 py-2 rounded-xl bg-card-bg border border-border-subtle text-xs text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-primary-solid hover:bg-primary-accent text-white"
            aria-label="Send story reply"
          >
            <Send className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              const authorId = activeStory.authorId;
              setActiveStoryId(null);
              openDirectChat(authorId);
            }}
            className="px-2.5 py-2 rounded-xl bg-card-bg border border-border-subtle text-xs font-semibold text-highlight whitespace-nowrap"
          >
            Chat
          </button>
        </form>
      </div>
    </div>
  );
}
