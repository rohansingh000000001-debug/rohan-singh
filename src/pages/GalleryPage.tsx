import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';

const ALBUMS = ['All', 'Riverside Meetups', 'Cricket Finals', 'Festivals & Lights', 'Chai Spots'] as const;

export function GalleryPage() {
  const { gallery, toggleGalleryLike } = useCommunity();
  const [album, setAlbum] = useState<(typeof ALBUMS)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    album === 'All' ? gallery : gallery.filter((g) => g.album === album);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
          Memories Gallery
        </h1>
        <p className="text-sm text-secondary-text">
          Sahwajpur ke meetups, cricket finals, aur festivals ke khubsurat albums
        </p>
      </div>

      {/* Album Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {ALBUMS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setAlbum(item);
              setLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              album === item
                ? 'bg-primary-solid text-white'
                : 'bg-card-bg border border-border-subtle text-secondary-text hover:text-main-text'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visiblePhotos.map((photo, idx) => (
          <article
            key={photo.id}
            className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden group flex flex-col"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative h-52 w-full overflow-hidden text-left"
            >
              <SmartImage
                src={photo.image}
                sceneKey={photo.sceneKey}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </button>
            <div className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-main-text truncate">{photo.title}</h2>
                <p className="text-xs text-secondary-text truncate">
                  {photo.photographer} · {photo.album}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleGalleryLike(photo.id)}
                className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 tabular-nums ${
                  photo.likedByMe ? 'text-highlight' : 'text-secondary-text hover:text-main-text'
                }`}
              >
                <Heart className={`w-4 h-4 ${photo.likedByMe ? 'fill-current' : ''}`} />
                <span>{photo.likes}</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-3xl rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-2xl">
            <div className="relative h-[60vh] max-h-[520px] w-full bg-main-bg">
              <SmartImage
                src={activePhoto.image}
                sceneKey={activePhoto.sceneKey}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="w-4 h-4" />
              </button>
              {lightboxIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(lightboxIndex - 1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              {lightboxIndex < visiblePhotos.length - 1 && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(lightboxIndex + 1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/80"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-headline text-xl font-semibold text-main-text">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-secondary-text">
                  Clicked by {activePhoto.photographer} · {activePhoto.album} · {activePhoto.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleGalleryLike(activePhoto.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tabular-nums ${
                  activePhoto.likedByMe
                    ? 'bg-primary-solid text-white'
                    : 'bg-secondary-bg border border-border-subtle text-main-text'
                }`}
              >
                <Heart className={`w-4 h-4 ${activePhoto.likedByMe ? 'fill-current' : ''}`} />
                <span>{activePhoto.likes} Likes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
