import React, { useState } from 'react';
import {
  Bookmark,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Send,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

export function ReelsPage() {
  const { reels, toggleLikeReel, toggleSaveReel, addReelComment, showToast, navigate } =
    useCommunity();
  const [playingId, setPlayingId] = useState<string | null>(reels[0]?.id ?? null);
  const [muted, setMuted] = useState(false);
  const [openCommentsId, setOpenCommentsId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');

  const handleAddComment = (e: React.FormEvent, reelId: string) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addReelComment(reelId, commentInput);
    setCommentInput('');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
          Sahwajpur Reels
        </h1>
        <p className="text-sm text-secondary-text">
          Vertical community moments, music nights, food trails aur riverfront clips
        </p>
      </div>

      <div className="flex flex-col items-center gap-6">
        {reels.map((reel) => {
          const isPlaying = playingId === reel.id;
          const commentsOpen = openCommentsId === reel.id;

          return (
            <article
              key={reel.id}
              className="w-full max-w-md rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-xl"
            >
              <div className="relative h-[460px] w-full overflow-hidden">
                <SmartImage
                  src={reel.image}
                  sceneKey={reel.sceneKey}
                  alt={reel.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

                {/* Top Controls */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-white bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-lg tabular-nums">
                    {isPlaying ? 'Playing' : 'Paused'} · {reel.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                    className="p-2 rounded-full bg-black/50 text-white hover:bg-black/75"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

                {/* Center Play/Pause Tap */}
                <button
                  type="button"
                  onClick={() => setPlayingId(isPlaying ? null : reel.id)}
                  aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <span
                    className={`w-14 h-14 rounded-full bg-black/55 text-white flex items-center justify-center transition-opacity ${
                      isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 fill-current" />
                    )}
                  </span>
                </button>

                {/* Right Action Column */}
                <div className="absolute right-3 bottom-4 z-10 flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLikeReel(reel.id)}
                    className="flex flex-col items-center gap-1 text-white"
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        reel.likedByMe ? 'bg-primary-solid' : 'bg-black/50 hover:bg-black/75'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${reel.likedByMe ? 'fill-current' : ''}`} />
                    </span>
                    <span className="text-xs font-mono tabular-nums">{reel.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenCommentsId(commentsOpen ? null : reel.id)}
                    className="flex flex-col items-center gap-1 text-white"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono tabular-nums">{reel.comments.length}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => showToast(`Shared "${reel.title}"`, 'success')}
                    className="flex flex-col items-center gap-1 text-white"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 flex items-center justify-center">
                      <Share2 className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-mono tabular-nums">{reel.shares}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleSaveReel(reel.id)}
                    aria-label="Save reel"
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      reel.saved ? 'bg-primary-solid text-white' : 'bg-black/50 text-white'
                    }`}
                  >
                    <Bookmark className={`w-5 h-5 ${reel.saved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Bottom Metadata */}
                <div className="absolute left-4 right-16 bottom-4 z-10 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => navigate('profile', { profileId: reel.authorId })}
                    className="flex items-center gap-2 text-left"
                  >
                    <SmartAvatar
                      src={reel.authorAvatar}
                      name={reel.authorName}
                      sizeClass="w-8 h-8"
                    />
                    <span className="text-sm font-semibold text-white">{reel.authorName}</span>
                    <span className="font-mono text-xs text-white/75">{reel.authorHandle}</span>
                  </button>
                  <h2 className="font-headline text-lg font-semibold text-white leading-tight">
                    {reel.title}
                  </h2>
                  <p className="text-xs text-white/85 line-clamp-2">{reel.description}</p>
                </div>
              </div>

              {commentsOpen && (
                <div className="p-4 border-t border-border-subtle bg-secondary-bg flex flex-col gap-3">
                  <div className="flex flex-col gap-2 max-h-36 overflow-y-auto">
                    {reel.comments.map((c, idx) => (
                      <div
                        key={idx}
                        className="text-xs text-secondary-text bg-card-bg px-3 py-2 rounded-xl border border-border-subtle"
                      >
                        {c}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={(e) => handleAddComment(e, reel.id)} className="flex gap-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 px-3 py-2 rounded-xl bg-card-bg border border-border-subtle text-xs text-main-text focus:outline-none focus:border-primary-accent"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 rounded-xl bg-primary-solid text-white text-xs font-semibold"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
