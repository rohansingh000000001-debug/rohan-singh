import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CURRENT_USER,
  INITIAL_EVENTS,
  INITIAL_FILES,
  INITIAL_GALLERY,
  INITIAL_LEADERBOARD,
  INITIAL_MEMBERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_REELS,
  INITIAL_SETTINGS,
  INITIAL_STORIES,
  INITIAL_THREADS,
} from '../data/seedData';
import {
  ChatThread,
  CommunityEvent,
  FeedPost,
  GalleryPhoto,
  LeaderboardEntry,
  Member,
  NotificationItem,
  PageId,
  ReelItem,
  SceneKey,
  SharedFileItem,
  StoryItem,
  ToastMessage,
  UserSettings,
} from '../types';

const STORAGE_KEY = 'sahwajpur_group_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  currentUser: Member;
  members: Member[];
  posts: FeedPost[];
  stories: StoryItem[];
  reels: ReelItem[];
  threads: ChatThread[];
  events: CommunityEvent[];
  gallery: GalleryPhoto[];
  files: SharedFileItem[];
  notifications: NotificationItem[];
  leaderboard: LeaderboardEntry[];
  settings: UserSettings;
  wishedBirthdays: Record<string, string>;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        isAuthenticated: parsed.isAuthenticated ?? true,
        currentUser: parsed.currentUser ?? INITIAL_CURRENT_USER,
        members: parsed.members ?? INITIAL_MEMBERS,
        posts: parsed.posts ?? INITIAL_POSTS,
        stories: parsed.stories ?? INITIAL_STORIES,
        reels: parsed.reels ?? INITIAL_REELS,
        threads: parsed.threads ?? INITIAL_THREADS,
        events: parsed.events ?? INITIAL_EVENTS,
        gallery: parsed.gallery ?? INITIAL_GALLERY,
        files: parsed.files ?? INITIAL_FILES,
        notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
        leaderboard: parsed.leaderboard ?? INITIAL_LEADERBOARD,
        settings: parsed.settings ?? INITIAL_SETTINGS,
        wishedBirthdays: parsed.wishedBirthdays ?? {},
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    isAuthenticated: true,
    currentUser: INITIAL_CURRENT_USER,
    members: INITIAL_MEMBERS,
    posts: INITIAL_POSTS,
    stories: INITIAL_STORIES,
    reels: INITIAL_REELS,
    threads: INITIAL_THREADS,
    events: INITIAL_EVENTS,
    gallery: INITIAL_GALLERY,
    files: INITIAL_FILES,
    notifications: INITIAL_NOTIFICATIONS,
    leaderboard: INITIAL_LEADERBOARD,
    settings: INITIAL_SETTINGS,
    wishedBirthdays: {},
  };
}

interface CommunityContextValue extends PersistedState {
  currentPage: PageId;
  selectedProfileId: string;
  activeThreadId: string;
  activeStoryId: string | null;
  birthdayModalMemberId: string | null;
  toasts: ToastMessage[];
  unreadMessagesCount: number;
  unreadNotificationsCount: number;
  pendingRequestsCount: number;
  navigate: (page: PageId, opts?: { profileId?: string; threadId?: string }) => void;
  setActiveStoryId: (id: string | null) => void;
  setBirthdayModalMemberId: (id: string | null) => void;
  setActiveThreadId: (id: string) => void;
  showToast: (title: string, variant?: ToastMessage['variant']) => void;
  loginDemo: () => void;
  loginWithCredentials: (identifier: string) => void;
  signupUser: (payload: { name: string; handle: string; bio: string; avatar: string }) => void;
  logout: () => void;
  createPost: (payload: {
    text: string;
    category: string;
    location?: string;
    image?: string;
    sceneKey?: SceneKey;
  }) => void;
  toggleLikePost: (postId: string) => void;
  toggleBookmarkPost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  sharePost: (postId: string) => void;
  markStoryViewed: (storyId: string) => void;
  addStory: (caption: string, sceneKey: SceneKey) => void;
  toggleLikeReel: (reelId: string) => void;
  toggleSaveReel: (reelId: string) => void;
  addReelComment: (reelId: string, text: string) => void;
  acceptFriendRequest: (memberId: string) => void;
  declineFriendRequest: (memberId: string) => void;
  toggleFriendRequest: (memberId: string) => void;
  sendMessage: (threadId: string, text: string, isVoice?: boolean, voiceDuration?: string) => void;
  markThreadRead: (threadId: string) => void;
  openDirectChat: (memberId: string) => void;
  setEventRsvp: (eventId: string, status: CommunityEvent['myRsvp']) => void;
  createEvent: (payload: {
    title: string;
    date: string;
    time: string;
    location: string;
    category: string;
    description: string;
    sceneKey: SceneKey;
  }) => void;
  sendBirthdayWish: (memberId: string, message: string) => void;
  toggleGalleryLike: (photoId: string) => void;
  addFile: (payload: { name: string; type: SharedFileItem['type']; size: string; category: string }) => void;
  downloadFile: (fileId: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  updateProfile: (partial: Partial<Pick<Member, 'name' | 'bio' | 'location' | 'avatar'>>) => void;
  recordGameWin: (gameName: string, scoreDelta: number) => void;
  resetDemoData: () => void;
}

const CommunityContext = createContext<CommunityContextValue | null>(null);

const VALID_PAGES: PageId[] = [
  'home',
  'explore',
  'friends',
  'messages',
  'groups',
  'stories',
  'reels',
  'events',
  'games',
  'gallery',
  'files',
  'notifications',
  'settings',
  'profile',
  'founder',
  'login',
  'signup',
];

function getInitialPage(isAuthenticated: boolean): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (VALID_PAGES.includes(hash)) {
    return hash;
  }
  return isAuthenticated ? 'home' : 'login';
}

export function CommunityProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    getInitialPage(loadInitialState().isAuthenticated)
  );
  const [selectedProfileId, setSelectedProfileId] = useState<string>(state.currentUser.id);
  const [activeThreadId, setActiveThreadId] = useState<string>(state.threads[0]?.id ?? 'thread-group-adda');
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [birthdayModalMemberId, setBirthdayModalMemberId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (title: string, variant: ToastMessage['variant'] = 'default') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, title, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const navigate = (page: PageId, opts?: { profileId?: string; threadId?: string }) => {
    if (opts?.profileId) {
      setSelectedProfileId(opts.profileId);
    } else if (page === 'profile') {
      setSelectedProfileId(state.currentUser.id);
    }
    if (opts?.threadId) {
      setActiveThreadId(opts.threadId);
    } else if (page === 'groups') {
      const firstGroup = state.threads.find((t) => t.type === 'group');
      if (firstGroup) setActiveThreadId(firstGroup.id);
    } else if (page === 'messages') {
      const firstDirect = state.threads.find((t) => t.type === 'direct');
      if (firstDirect) setActiveThreadId(firstDirect.id);
    }
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loginDemo = () => {
    setState((prev) => ({ ...prev, isAuthenticated: true }));
    navigate('home');
    showToast('Swagat hai wapas, Aarav! ❤️', 'success');
  };

  const loginWithCredentials = (identifier: string) => {
    const trimmed = identifier.trim();
    if (!trimmed) return;
    setState((prev) => ({ ...prev, isAuthenticated: true }));
    navigate('home');
    showToast(`Logged in as ${trimmed}`, 'success');
  };

  const signupUser = (payload: { name: string; handle: string; bio: string; avatar: string }) => {
    const cleanHandle = payload.handle.startsWith('@')
      ? payload.handle
      : `@${payload.handle.toLowerCase().replace(/\s+/g, '.')}`;
    const newMember: Member = {
      id: 'aarav',
      name: payload.name.trim() || 'Aarav Sharma',
      handle: cleanHandle || '@sahwajpur.member',
      avatar: payload.avatar,
      coverImage: INITIAL_CURRENT_USER.coverImage,
      coverScene: 'riverside',
      bio:
        payload.bio.trim() ||
        'Proud member of SAHWAJPUR GROUP. Sharing stories, chai moments, and community memories.',
      location: 'Sahwajpur',
      online: true,
      isFriend: true,
      mutualFriends: 12,
      postsCount: 1,
      friendsCount: 4,
      photosCount: 1,
      eventsHosted: 0,
    };
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      currentUser: newMember,
      members: prev.members.map((m) => (m.id === prev.currentUser.id ? newMember : m)),
    }));
    navigate('home');
    showToast(`Welcome to SAHWAJPUR GROUP, ${newMember.name}!`, 'success');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    navigate('login');
    showToast('Signed out cleanly. Phir milenge!');
  };

  const createPost: CommunityContextValue['createPost'] = (payload) => {
    const newPost: FeedPost = {
      id: `post-${Date.now()}`,
      authorId: state.currentUser.id,
      authorName: state.currentUser.name,
      authorHandle: state.currentUser.handle,
      authorAvatar: state.currentUser.avatar,
      timestamp: 'Just now',
      location: payload.location || state.currentUser.location || 'Sahwajpur',
      category: payload.category || 'Community',
      text: payload.text.trim(),
      image: payload.image,
      sceneKey: payload.sceneKey,
      likes: 0,
      likedByMe: false,
      bookmarked: false,
      shares: 0,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
      currentUser: { ...prev.currentUser, postsCount: prev.currentUser.postsCount + 1 },
      members: prev.members.map((m) =>
        m.id === prev.currentUser.id ? { ...m, postsCount: m.postsCount + 1 } : m
      ),
    }));
    showToast('Post shared with Sahwajpur Group!', 'success');
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    }));
  };

  const toggleBookmarkPost = (postId: string) => {
    setState((prev) => {
      const target = prev.posts.find((p) => p.id === postId);
      const nextBookmarked = !target?.bookmarked;
      showToast(nextBookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks');
      return {
        ...prev,
        posts: prev.posts.map((p) => (p.id === postId ? { ...p, bookmarked: !p.bookmarked } : p)),
      };
    });
  };

  const addComment = (postId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorId: prev.currentUser.id,
                  authorName: prev.currentUser.name,
                  authorAvatar: prev.currentUser.avatar,
                  text: clean,
                  timestamp: 'Just now',
                },
              ],
            }
          : p
      ),
    }));
    showToast('Comment added');
  };

  const sharePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, shares: p.shares + 1 } : p)),
    }));
    showToast('Post link copied for sharing!', 'success');
  };

  const markStoryViewed = (storyId: string) => {
    setState((prev) => ({
      ...prev,
      stories: prev.stories.map((s) => (s.id === storyId ? { ...s, viewed: true } : s)),
    }));
  };

  const addStory = (caption: string, sceneKey: SceneKey) => {
    const newStory: StoryItem = {
      id: `st-${Date.now()}`,
      authorId: state.currentUser.id,
      authorName: state.currentUser.name,
      authorHandle: state.currentUser.handle,
      authorAvatar: state.currentUser.avatar,
      timestamp: 'Just now',
      caption: caption.trim() || 'Live from Sahwajpur!',
      sceneKey,
      viewed: false,
    };
    setState((prev) => ({ ...prev, stories: [newStory, ...prev.stories] }));
    showToast('Your story is live for 24 hours!', 'success');
  };

  const toggleLikeReel = (reelId: string) => {
    setState((prev) => ({
      ...prev,
      reels: prev.reels.map((r) =>
        r.id === reelId
          ? { ...r, likedByMe: !r.likedByMe, likes: r.likedByMe ? r.likes - 1 : r.likes + 1 }
          : r
      ),
    }));
  };

  const toggleSaveReel = (reelId: string) => {
    setState((prev) => ({
      ...prev,
      reels: prev.reels.map((r) => (r.id === reelId ? { ...r, saved: !r.saved } : r)),
    }));
    showToast('Reel bookmark updated');
  };

  const addReelComment = (reelId: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      reels: prev.reels.map((r) =>
        r.id === reelId ? { ...r, comments: [...r.comments, text.trim()] } : r
      ),
    }));
    showToast('Comment posted on reel');
  };

  const acceptFriendRequest = (memberId: string) => {
    const target = state.members.find((m) => m.id === memberId);
    setState((prev) => ({
      ...prev,
      currentUser: { ...prev.currentUser, friendsCount: prev.currentUser.friendsCount + 1 },
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, isFriend: true, requestStatus: 'none' } : m
      ),
    }));
    if (target) showToast(`${target.name} is now your friend!`, 'success');
  };

  const declineFriendRequest = (memberId: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.id === memberId ? { ...m, requestStatus: 'none' } : m
      ),
    }));
    showToast('Friend request declined');
  };

  const toggleFriendRequest = (memberId: string) => {
    const target = state.members.find((m) => m.id === memberId);
    if (!target) return;
    setState((prev) => ({
      ...prev,
      members: prev.members.map((m) => {
        if (m.id !== memberId) return m;
        if (m.isFriend) {
          return { ...m, isFriend: false, requestStatus: 'none' };
        }
        return {
          ...m,
          requestStatus: m.requestStatus === 'sent' ? 'none' : 'sent',
        };
      }),
    }));
    if (target.isFriend) {
      showToast(`Removed ${target.name} from friends`);
    } else if (target.requestStatus === 'sent') {
      showToast('Friend request cancelled');
    } else {
      showToast(`Friend request sent to ${target.name}`, 'success');
    }
  };

  const sendMessage = (
    threadId: string,
    text: string,
    isVoice = false,
    voiceDuration?: string
  ) => {
    const clean = text.trim();
    if (!clean && !isVoice) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: 0,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderId: prev.currentUser.id,
                  senderName: prev.currentUser.name,
                  senderAvatar: prev.currentUser.avatar,
                  text: isVoice ? 'Voice note' : clean,
                  timestamp: now,
                  isVoice,
                  voiceDuration,
                },
              ],
            }
          : t
      ),
    }));
  };

  const markThreadRead = (threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) => (t.id === threadId ? { ...t, unread: 0 } : t)),
    }));
  };

  const openDirectChat = (memberId: string) => {
    const existing = state.threads.find((t) => t.memberId === memberId);
    if (existing) {
      markThreadRead(existing.id);
      navigate('messages', { threadId: existing.id });
      return;
    }
    const member = state.members.find((m) => m.id === memberId);
    if (!member) return;
    const newThread: ChatThread = {
      id: `thread-${member.id}`,
      type: 'direct',
      name: member.name,
      subtitle: `${member.handle} · ${member.online ? 'Online' : 'Offline'}`,
      avatar: member.avatar,
      memberId: member.id,
      unread: 0,
      online: member.online,
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          senderId: member.id,
          senderName: member.name,
          senderAvatar: member.avatar,
          text: `Hey ${state.currentUser.name.split(' ')[0]}! Kya haal hain Sahwajpur mein?`,
          timestamp: 'Just now',
        },
      ],
    };
    setState((prev) => ({ ...prev, threads: [newThread, ...prev.threads] }));
    navigate('messages', { threadId: newThread.id });
  };

  const setEventRsvp = (eventId: string, status: CommunityEvent['myRsvp']) => {
    setState((prev) => ({
      ...prev,
      events: prev.events.map((ev) => {
        if (ev.id !== eventId) return ev;
        let going = ev.goingCount;
        let interested = ev.interestedCount;
        if (ev.myRsvp === 'going') going = Math.max(0, going - 1);
        if (ev.myRsvp === 'interested') interested = Math.max(0, interested - 1);
        if (status === 'going') going += 1;
        if (status === 'interested') interested += 1;
        return { ...ev, myRsvp: status, goingCount: going, interestedCount: interested };
      }),
    }));
    showToast(
      status === 'going'
        ? "RSVP updated: You're Going!"
        : status === 'interested'
        ? 'Marked as Interested'
        : 'RSVP cleared',
      'success'
    );
  };

  const createEvent: CommunityContextValue['createEvent'] = (payload) => {
    const newEvent: CommunityEvent = {
      id: `ev-${Date.now()}`,
      title: payload.title.trim(),
      date: payload.date,
      time: payload.time,
      location: payload.location.trim(),
      category: payload.category,
      hostName: state.currentUser.name,
      description: payload.description.trim(),
      sceneKey: payload.sceneKey,
      goingCount: 1,
      interestedCount: 0,
      myRsvp: 'going',
    };
    setState((prev) => ({
      ...prev,
      events: [newEvent, ...prev.events],
      currentUser: { ...prev.currentUser, eventsHosted: prev.currentUser.eventsHosted + 1 },
    }));
    showToast('Community event published!', 'success');
  };

  const sendBirthdayWish = (memberId: string, message: string) => {
    const member = state.members.find((m) => m.id === memberId);
    setState((prev) => ({
      ...prev,
      wishedBirthdays: { ...prev.wishedBirthdays, [memberId]: message },
    }));
    setBirthdayModalMemberId(null);
    if (member) {
      showToast(`Birthday wish sent to ${member.name}! 🎂`, 'success');
    }
  };

  const toggleGalleryLike = (photoId: string) => {
    setState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) =>
        g.id === photoId
          ? { ...g, likedByMe: !g.likedByMe, likes: g.likedByMe ? g.likes - 1 : g.likes + 1 }
          : g
      ),
    }));
  };

  const addFile: CommunityContextValue['addFile'] = (payload) => {
    const newFile: SharedFileItem = {
      id: `file-${Date.now()}`,
      name: payload.name,
      type: payload.type,
      size: payload.size,
      uploadedBy: state.currentUser.name,
      uploadedAt: 'Just now',
      category: payload.category,
      downloads: 0,
    };
    setState((prev) => ({ ...prev, files: [newFile, ...prev.files] }));
    showToast(`Uploaded ${payload.name}`, 'success');
  };

  const downloadFile = (fileId: string) => {
    const file = state.files.find((f) => f.id === fileId);
    setState((prev) => ({
      ...prev,
      files: prev.files.map((f) => (f.id === fileId ? { ...f, downloads: f.downloads + 1 } : f)),
    }));
    if (file) showToast(`Downloading ${file.name}...`, 'success');
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('All notifications marked as read');
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const updateSettings = (partial: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
    showToast('Preferences saved', 'success');
  };

  const updateProfile: CommunityContextValue['updateProfile'] = (partial) => {
    setState((prev) => {
      const updatedUser = { ...prev.currentUser, ...partial };
      return {
        ...prev,
        currentUser: updatedUser,
        members: prev.members.map((m) => (m.id === updatedUser.id ? updatedUser : m)),
      };
    });
    showToast('Profile updated!', 'success');
  };

  const recordGameWin = (gameName: string, scoreDelta: number) => {
    setState((prev) => {
      const exists = prev.leaderboard.some(
        (entry) => entry.handle === prev.currentUser.handle
      );
      const nextBoard = exists
        ? prev.leaderboard.map((entry) =>
            entry.handle === prev.currentUser.handle
              ? {
                  ...entry,
                  game: gameName,
                  score: entry.score + scoreDelta,
                  wins: entry.wins + 1,
                }
              : entry
          )
        : [
            ...prev.leaderboard,
            {
              id: `lb-${Date.now()}`,
              name: prev.currentUser.name,
              handle: prev.currentUser.handle,
              avatar: prev.currentUser.avatar,
              game: gameName,
              score: scoreDelta,
              wins: 1,
            },
          ];
      return {
        ...prev,
        leaderboard: [...nextBoard].sort((a, b) => b.score - a.score),
      };
    });
    showToast(`+${scoreDelta} points added to ${gameName} leaderboard!`, 'success');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      isAuthenticated: true,
      currentUser: INITIAL_CURRENT_USER,
      members: INITIAL_MEMBERS,
      posts: INITIAL_POSTS,
      stories: INITIAL_STORIES,
      reels: INITIAL_REELS,
      threads: INITIAL_THREADS,
      events: INITIAL_EVENTS,
      gallery: INITIAL_GALLERY,
      files: INITIAL_FILES,
      notifications: INITIAL_NOTIFICATIONS,
      leaderboard: INITIAL_LEADERBOARD,
      settings: INITIAL_SETTINGS,
      wishedBirthdays: {},
    });
    showToast('Community data restored to defaults', 'success');
  };

  const unreadMessagesCount = state.threads.reduce((acc, t) => acc + t.unread, 0);
  const unreadNotificationsCount = state.notifications.filter((n) => !n.read).length;
  const pendingRequestsCount = state.members.filter(
    (m) => m.requestStatus === 'incoming' && !m.isFriend
  ).length;

  return (
    <CommunityContext.Provider
      value={{
        ...state,
        currentPage,
        selectedProfileId,
        activeThreadId,
        activeStoryId,
        birthdayModalMemberId,
        toasts,
        unreadMessagesCount,
        unreadNotificationsCount,
        pendingRequestsCount,
        navigate,
        setActiveStoryId,
        setBirthdayModalMemberId,
        setActiveThreadId,
        showToast,
        loginDemo,
        loginWithCredentials,
        signupUser,
        logout,
        createPost,
        toggleLikePost,
        toggleBookmarkPost,
        addComment,
        sharePost,
        markStoryViewed,
        addStory,
        toggleLikeReel,
        toggleSaveReel,
        addReelComment,
        acceptFriendRequest,
        declineFriendRequest,
        toggleFriendRequest,
        sendMessage,
        markThreadRead,
        openDirectChat,
        setEventRsvp,
        createEvent,
        sendBirthdayWish,
        toggleGalleryLike,
        addFile,
        downloadFile,
        markAllNotificationsRead,
        markNotificationRead,
        updateSettings,
        updateProfile,
        recordGameWin,
        resetDemoData,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
}

export function useCommunity() {
  const ctx = useContext(CommunityContext);
  if (!ctx) throw new Error('useCommunity must be used inside CommunityProvider');
  return ctx;
}
