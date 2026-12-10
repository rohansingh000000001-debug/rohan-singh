import React, { useState } from 'react';
import { Bookmark, Heart, MessageCircle, Send, Share2 } from 'lucide-react';
import { useCommunity } from '../context/CommunityContext';
import { FeedPost } from '../types';
import { SmartAvatar, SmartImage } from './VisualMedia';

export function PostCard({ post }: { post: FeedPost }) {
  const { toggleLikePost, toggleBookmarkPost, addComment, sharePost, navigate } = useCommunity();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
    setShowComments(true);
  };

  return (
    <article className="rounded-2xl bg-card-bg border border-border-subtle p-5 sm:p-6 flex flex-col gap-4 transition-colors">
      <header className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('profile', { profileId: post.authorId })}
          className="flex items-center gap-3 text-left group min-w-0"
        >
          <SmartAvatar src={post.authorAvatar} name={post.authorName} />
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-title text-[16px] font-semibold text-main-text group-hover:text-highlight transition-colors truncate">
                {post.authorName}
              </span>
              <span className="font-mono text-xs text-muted-text truncate">
                {post.authorHandle}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-secondary-text tabular-nums flex-wrap">
              <span>{post.timestamp}</span>
              {post.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{post.location}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="text-highlight">{post.category}</span>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => toggleBookmarkPost(post.id)}
          aria-label={post.bookmarked ? 'Remove bookmark' : 'Bookmark post'}
          className={`p-2 rounded-lg transition-colors shrink-0 ${
            post.bookmarked
              ? 'text-highlight bg-primary-soft'
              : 'text-secondary-text hover:text-main-text hover:bg-surface-hover'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${post.bookmarked ? 'fill-current' : ''}`} />
        </button>
      </header>

      <p className="font-body text-[15px] leading-[22px] text-main-text max-w-prose">
        {post.text}
      </p>

      {(post.image || post.sceneKey) && (
        <div className="rounded-xl overflow-hidden border border-border-subtle">
          <SmartImage
            src={post.image}
            sceneKey={post.sceneKey}
            alt={`${post.authorName}'s memory from ${post.location || 'Sahwajpur'}`}
            className="w-full h-60 sm:h-72 object-cover"
          />
        </div>
      )}

      <footer className="flex items-center justify-between pt-3 border-t border-border-subtle">
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={() => toggleLikePost(post.id)}
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors min-h-[36px] ${
              post.likedByMe ? 'text-highlight' : 'text-secondary-text hover:text-main-text'
            }`}
          >
            <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-current' : ''}`} />
            <span className="tabular-nums">{post.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-text hover:text-main-text transition-colors min-h-[36px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="tabular-nums">{post.comments.length}</span>
          </button>

          <button
            type="button"
            onClick={() => sharePost(post.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary-text hover:text-main-text transition-colors min-h-[36px]"
          >
            <Share2 className="w-4 h-4" />
            <span className="tabular-nums">{post.shares}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowComments((v) => !v)}
          className="text-xs font-medium text-secondary-text hover:text-highlight transition-colors"
        >
          {showComments ? 'Hide comments' : 'Add comment'}
        </button>
      </footer>

      {showComments && (
        <div className="pt-3 border-t border-border-subtle flex flex-col gap-3">
          {post.comments.length === 0 ? (
            <p className="text-xs text-muted-text">
              Abhi koi comment nahi hai — pehla comment aap likhein!
            </p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-secondary-bg border border-border-subtle"
                >
                  <SmartAvatar
                    src={comment.authorAvatar}
                    name={comment.authorName}
                    sizeClass="w-7 h-7"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-main-text">{comment.authorName}</span>
                      <span className="font-mono text-[11px] text-muted-text tabular-nums">
                        {comment.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-text mt-0.5 leading-relaxed">
                      {comment.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a warm reply..."
              className="flex-1 px-3 py-2 rounded-xl bg-secondary-bg border border-border-subtle text-xs text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          </form>
        </div>
      )}
    </article>
  );
}
