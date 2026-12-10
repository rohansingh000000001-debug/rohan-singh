export type PageId =
  | 'home'
  | 'explore'
  | 'friends'
  | 'messages'
  | 'groups'
  | 'stories'
  | 'reels'
  | 'events'
  | 'games'
  | 'gallery'
  | 'files'
  | 'notifications'
  | 'settings'
  | 'profile'
  | 'founder'
  | 'login'
  | 'signup';

export type SceneKey =
  | 'riverside'
  | 'chai_night'
  | 'cricket_stadium'
  | 'lantern_fest'
  | 'monsoon_jam'
  | 'sahwajpur_dawn';

export interface Member {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  coverScene?: SceneKey;
  coverImage?: string;
  bio: string;
  location: string;
  roleBadge?: string;
  online: boolean;
  isFriend: boolean;
  requestStatus?: 'none' | 'incoming' | 'sent';
  mutualFriends: number;
  postsCount: number;
  friendsCount: number;
  photosCount: number;
  eventsHosted: number;
  birthday?: string;
  isBirthdayToday?: boolean;
}

export interface PostComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timestamp: string;
}

export interface FeedPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  timestamp: string;
  location?: string;
  category: string;
  text: string;
  image?: string;
  sceneKey?: SceneKey;
  likes: number;
  likedByMe: boolean;
  bookmarked: boolean;
  shares: number;
  comments: PostComment[];
}

export interface StoryItem {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  timestamp: string;
  caption: string;
  sceneKey: SceneKey;
  image?: string;
  viewed: boolean;
}

export interface ReelItem {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  sceneKey: SceneKey;
  image?: string;
  likes: number;
  likedByMe: boolean;
  saved: boolean;
  comments: string[];
  shares: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isVoice?: boolean;
  voiceDuration?: string;
}

export interface ChatThread {
  id: string;
  type: 'direct' | 'group';
  name: string;
  subtitle: string;
  avatar?: string;
  memberId?: string;
  membersCount?: number;
  unread: number;
  online?: boolean;
  messages: ChatMessage[];
}

export interface CommunityEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  hostName: string;
  description: string;
  sceneKey: SceneKey;
  image?: string;
  goingCount: number;
  interestedCount: number;
  myRsvp: 'going' | 'interested' | 'none';
}

export interface GalleryPhoto {
  id: string;
  title: string;
  album: 'Riverside Meetups' | 'Cricket Finals' | 'Festivals & Lights' | 'Chai Spots';
  photographer: string;
  date: string;
  likes: number;
  likedByMe: boolean;
  sceneKey?: SceneKey;
  image?: string;
}

export interface SharedFileItem {
  id: string;
  name: string;
  type: 'PDF' | 'IMG' | 'ZIP' | 'DOC';
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  category: string;
  downloads: number;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'friend' | 'event' | 'mention';
  actorName: string;
  actorAvatar: string;
  text: string;
  timestamp: string;
  read: boolean;
  targetPage: PageId;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  game: string;
  score: number;
  wins: number;
}

export interface UserSettings {
  profilePublic: boolean;
  showOnlineStatus: boolean;
  requireTagApproval: boolean;
  pushNotifications: boolean;
  birthdayReminders: boolean;
  groupMentions: boolean;
}

export interface ToastMessage {
  id: string;
  title: string;
  variant?: 'default' | 'success' | 'warning';
}
