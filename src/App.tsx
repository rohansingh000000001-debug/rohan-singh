/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info } from 'lucide-react';
import { AppShell } from './components/AppShell';
import { BirthdayWishModal } from './components/BirthdayWishModal';
import { StoryViewerModal } from './components/StoryViewerModal';
import { CommunityProvider, useCommunity } from './context/CommunityContext';
import { LoginPage, SignupPage } from './pages/AuthPages';
import { ChatPage } from './pages/ChatPage';
import { EventsPage } from './pages/EventsPage';
import { ExplorePage } from './pages/ExplorePage';
import { FilesPage } from './pages/FilesPage';
import { FounderPage } from './pages/FounderPage';
import { FriendsPage } from './pages/FriendsPage';
import { GalleryPage } from './pages/GalleryPage';
import { GamesPage } from './pages/GamesPage';
import { HomePage } from './pages/HomePage';
import { NotificationsPage } from './pages/NotificationsPage';
import { ProfilePage } from './pages/ProfilePage';
import { ReelsPage } from './pages/ReelsPage';
import { SettingsPage } from './pages/SettingsPage';
import { StoriesPage } from './pages/StoriesPage';

function ToastContainer() {
  const { toasts } = useCommunity();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-16 lg:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="px-4 py-3 rounded-xl bg-card-bg border border-border-active shadow-2xl flex items-center gap-2.5 text-sm font-medium text-main-text"
        >
          {toast.variant === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-highlight shrink-0" />
          )}
          <span>{toast.title}</span>
        </div>
      ))}
    </div>
  );
}

function AppRouter() {
  const { currentPage, isAuthenticated } = useCommunity();

  if (currentPage === 'login' || (!isAuthenticated && currentPage !== 'signup')) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  if (currentPage === 'signup') {
    return (
      <>
        <SignupPage />
        <ToastContainer />
      </>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'explore':
        return <ExplorePage />;
      case 'friends':
        return <FriendsPage />;
      case 'messages':
        return <ChatPage defaultFilter="all" />;
      case 'groups':
        return <ChatPage defaultFilter="group" />;
      case 'stories':
        return <StoriesPage />;
      case 'reels':
        return <ReelsPage />;
      case 'events':
        return <EventsPage />;
      case 'games':
        return <GamesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'files':
        return <FilesPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'settings':
        return <SettingsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'founder':
        return <FounderPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <AppShell>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </AppShell>
      <StoryViewerModal />
      <BirthdayWishModal />
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <CommunityProvider>
      <AppRouter />
    </CommunityProvider>
  );
}
