import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Play,
  Send,
  Smile,
  UsersRound,
  Volume2,
} from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

const EMOJIS = ['❤️', '😂', '🙏', '🔥', '☕', '🏏', '🎉', '🙌', '🥳', '✨', '👍', '🎸'];

export function ChatPage({ defaultFilter = 'all' }: { defaultFilter?: 'all' | 'direct' | 'group' }) {
  const {
    currentUser,
    threads,
    activeThreadId,
    setActiveThreadId,
    sendMessage,
    markThreadRead,
    showToast,
  } = useCommunity();

  const [filter, setFilter] = useState<'all' | 'direct' | 'group'>(defaultFilter);
  const [messageText, setMessageText] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [typingThreadId, setTypingThreadId] = useState<string | null>(null);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFilter(defaultFilter);
  }, [defaultFilter]);

  useEffect(() => {
    if (!isRecording) return;
    const id = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  const filteredThreads =
    filter === 'all' ? threads : threads.filter((t) => t.type === filter);

  const activeThread =
    threads.find((t) => t.id === activeThreadId) ?? filteredThreads[0] ?? threads[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.id, activeThread?.messages.length]);

  const handleSelectThread = (id: string) => {
    setActiveThreadId(id);
    markThreadRead(id);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !messageText.trim()) return;
    const threadId = activeThread.id;
    sendMessage(threadId, messageText);
    setMessageText('');
    setShowEmojis(false);
    setTypingThreadId(threadId);
    window.setTimeout(() => {
      setTypingThreadId((curr) => (curr === threadId ? null : curr));
    }, 1800);
  };

  const handleVoiceToggle = () => {
    if (!activeThread) return;
    if (!isRecording) {
      setRecordSeconds(1);
      setIsRecording(true);
    } else {
      setIsRecording(false);
      const duration = `0:${String(Math.max(1, recordSeconds)).padStart(2, '0')}`;
      sendMessage(activeThread.id, 'Voice note', true, duration);
      setRecordSeconds(0);
      showToast('Voice note sent!', 'success');
    }
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            {filter === 'group' ? 'Community Groups & Adda' : 'Messages & Group Chat'}
          </h1>
          <p className="text-sm text-secondary-text">
            Doston ke saath direct baatein aur Sahwajpur group channels
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-secondary-bg p-1 rounded-xl border border-border-subtle">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'direct', label: 'Personal' },
              { id: 'group', label: 'Groups' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === item.id
                  ? 'bg-primary-solid text-white'
                  : 'text-secondary-text hover:text-main-text'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-card-bg border border-border-subtle overflow-hidden min-h-[600px]">
        {/* Conversation Switcher */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border-subtle bg-secondary-bg/60 p-3 flex flex-col gap-1.5 max-h-[260px] lg:max-h-[650px] overflow-y-auto">
          {filteredThreads.map((thread) => {
            const isActive = activeThread?.id === thread.id;
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => handleSelectThread(thread.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                  isActive
                    ? 'bg-primary-soft border border-border-active'
                    : 'hover:bg-surface-hover border border-transparent'
                }`}
              >
                {thread.type === 'group' ? (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-solid to-secondary-accent flex items-center justify-center shrink-0 text-white">
                    <UsersRound className="w-5 h-5" />
                  </div>
                ) : (
                  <SmartAvatar
                    src={thread.avatar}
                    name={thread.name}
                    online={thread.online}
                  />
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-main-text truncate">
                      {thread.name}
                    </span>
                    {thread.unread > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-primary-solid text-white text-[11px] font-semibold tabular-nums shrink-0">
                        {thread.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-secondary-text truncate mt-0.5">
                    {lastMsg
                      ? `${lastMsg.senderName.split(' ')[0]}: ${lastMsg.text}`
                      : thread.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Chat Panel */}
        {activeThread ? (
          <section className="lg:col-span-8 flex flex-col h-[560px] lg:h-[650px]">
            <header className="px-5 py-3.5 border-b border-border-subtle flex items-center justify-between gap-3 bg-secondary-bg/40">
              <div className="flex items-center gap-3 min-w-0">
                {activeThread.type === 'group' ? (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-solid to-secondary-accent flex items-center justify-center text-white shrink-0">
                    <UsersRound className="w-5 h-5" />
                  </div>
                ) : (
                  <SmartAvatar
                    src={activeThread.avatar}
                    name={activeThread.name}
                    online={activeThread.online}
                  />
                )}
                <div className="min-w-0">
                  <h2 className="font-title text-base font-semibold text-main-text truncate">
                    {activeThread.name}
                  </h2>
                  <p className="font-mono text-xs text-secondary-text truncate">
                    {typingThreadId === activeThread.id ? 'typing...' : activeThread.subtitle}
                  </p>
                </div>
              </div>
            </header>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3.5">
              {activeThread.messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isMe && (
                      <SmartAvatar
                        src={msg.senderAvatar}
                        name={msg.senderName}
                        sizeClass="w-8 h-8"
                      />
                    )}
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 flex flex-col gap-1 ${
                        isMe
                          ? 'bg-primary-solid text-white rounded-br-sm'
                          : 'bg-secondary-bg border border-border-subtle text-main-text rounded-bl-sm'
                      }`}
                    >
                      {!isMe && activeThread.type === 'group' && (
                        <span className="text-[11px] font-semibold text-highlight">
                          {msg.senderName}
                        </span>
                      )}

                      {msg.isVoice ? (
                        <button
                          type="button"
                          onClick={() => {
                            setPlayingVoiceId(playingVoiceId === msg.id ? null : msg.id);
                            showToast('Playing voice message...');
                          }}
                          className="flex items-center gap-3 py-1"
                        >
                          <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                            {playingVoiceId === msg.id ? (
                              <Volume2 className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-current" />
                            )}
                          </span>
                          <div className="flex items-center gap-1">
                            {[12, 20, 14, 24, 16, 10, 22, 14].map((h, idx) => (
                              <span
                                key={idx}
                                style={{ height: `${h}px` }}
                                className="w-1 rounded-full bg-white/70"
                              />
                            ))}
                          </div>
                          <span className="font-mono text-xs tabular-nums">
                            {msg.voiceDuration || '0:04'}
                          </span>
                        </button>
                      ) : (
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      )}

                      <span
                        className={`font-mono text-[10px] tabular-nums self-end ${
                          isMe ? 'text-white/75' : 'text-muted-text'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {typingThreadId === activeThread.id && (
                <div className="flex items-center gap-2 text-xs text-secondary-text italic px-2">
                  <span>Someone is typing</span>
                  <span className="font-mono">...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer Bar */}
            <div className="relative p-3.5 border-t border-border-subtle bg-secondary-bg/40">
              {showEmojis && (
                <div className="absolute bottom-16 left-4 z-20 p-2.5 rounded-xl bg-card-bg border border-border-subtle shadow-xl flex flex-wrap gap-1.5 max-w-[260px]">
                  {EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setMessageText((t) => t + em)}
                      className="w-8 h-8 rounded-lg hover:bg-surface-hover flex items-center justify-center text-base"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={handleSend} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEmojis((v) => !v)}
                  aria-label="Toggle emoji picker"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-secondary-bg border border-border-subtle text-secondary-text hover:text-highlight transition-colors"
                >
                  <Smile className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleVoiceToggle}
                  aria-label={isRecording ? 'Stop and send voice note' : 'Record voice note'}
                  className={`min-w-[40px] min-h-[40px] px-2.5 flex items-center justify-center gap-1.5 rounded-xl border text-xs font-mono transition-colors ${
                    isRecording
                      ? 'bg-error-soft border-error text-error'
                      : 'bg-secondary-bg border-border-subtle text-secondary-text hover:text-highlight'
                  }`}
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isRecording && (
                    <span className="tabular-nums">
                      0:{String(recordSeconds).padStart(2, '0')}
                    </span>
                  )}
                </button>

                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={`Message ${activeThread.name}...`}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text placeholder:text-muted-text focus:outline-none focus:border-primary-accent"
                />

                <button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent disabled:opacity-45 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
