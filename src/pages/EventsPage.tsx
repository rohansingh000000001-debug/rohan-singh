import React, { useState } from 'react';
import { Cake, Calendar, Check, MapPin, Plus, Star, X } from 'lucide-react';
import { SmartAvatar, SmartImage } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';
import { SceneKey } from '../types';

export function EventsPage() {
  const {
    events,
    members,
    setEventRsvp,
    createEvent,
    setBirthdayModalMemberId,
    wishedBirthdays,
  } = useCommunity();

  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('Sat, Dec 20');
  const [time, setTime] = useState('6:00 PM');
  const [location, setLocation] = useState('Sahwajpur Riverside');
  const [category, setCategory] = useState('Community Meetup');
  const [description, setDescription] = useState('');
  const [sceneKey, setSceneKey] = useState<SceneKey>('riverside');

  const birthdayMembers = members.filter((m) => m.birthday);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) return;
    createEvent({
      title,
      date,
      time,
      location,
      category,
      description: description || 'Join neighbors and friends from Sahwajpur Group!',
      sceneKey,
    });
    setTitle('');
    setDescription('');
    setShowCreate(false);
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-main-text">
            Events & Birthdays
          </h1>
          <p className="text-sm text-secondary-text">
            Sahwajpur meetups, cricket tournaments aur doston ke birthdays
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors whitespace-nowrap"
        >
          {showCreate ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{showCreate ? 'Close Form' : 'Create Event'}</span>
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl bg-card-bg border border-border-active p-5 flex flex-col gap-4"
        >
          <h2 className="font-title text-base font-semibold text-main-text">
            Host a New Sahwajpur Event
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event Title (e.g. Winter Bonfire Chai Night)"
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Date (e.g. Sun, Dec 21)"
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Time (e.g. 6:30 PM)"
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none"
            >
              <option value="Community Meetup">Community Meetup</option>
              <option value="Sports">Sports</option>
              <option value="Music & Arts">Music & Arts</option>
              <option value="Food & Chai">Food & Chai</option>
            </select>
            <select
              value={sceneKey}
              onChange={(e) => setSceneKey(e.target.value as SceneKey)}
              className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none"
            >
              <option value="riverside">Riverside Cover</option>
              <option value="lantern_fest">Lantern Festival</option>
              <option value="cricket_stadium">Cricket Turf</option>
              <option value="chai_night">Chai Night</option>
              <option value="monsoon_jam">Terrace Jam</option>
            </select>
          </div>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Event details..."
            className="px-3.5 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle text-sm text-main-text focus:outline-none focus:border-primary-accent resize-none"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="self-start px-5 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent disabled:opacity-45 text-white text-sm font-semibold"
          >
            Publish Event
          </button>
        </form>
      )}

      {/* Birthdays Banner */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Cake className="w-5 h-5 text-highlight" />
          <h2 className="font-title text-base font-semibold text-main-text">
            Community Birthdays
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {birthdayMembers.map((m) => {
            const wished = Boolean(wishedBirthdays[m.id]);
            return (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-secondary-bg border border-border-subtle"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <SmartAvatar src={m.avatar} name={m.name} sizeClass="w-10 h-10" online={m.online} />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-main-text truncate">{m.name}</div>
                    <div className="text-xs text-highlight">
                      {m.isBirthdayToday ? 'Today! 🎂' : m.birthday}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setBirthdayModalMemberId(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    wished
                      ? 'bg-success-soft text-success border border-success/30'
                      : 'bg-primary-solid hover:bg-primary-accent text-white'
                  }`}
                >
                  {wished ? 'Wished ✓' : 'Send Wish'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Upcoming Events List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {events.map((ev) => (
          <article
            key={ev.id}
            className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="h-44 w-full overflow-hidden">
                <SmartImage
                  src={ev.image}
                  sceneKey={ev.sceneKey}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-xs text-highlight font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {ev.date} · {ev.time}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-semibold text-main-text">{ev.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-secondary-text">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {ev.location} · Hosted by {ev.hostName}
                  </span>
                </div>
                <p className="text-sm text-secondary-text leading-relaxed">{ev.description}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-secondary-text tabular-nums">
                {ev.goingCount} going · {ev.interestedCount} interested
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEventRsvp(ev.id, ev.myRsvp === 'going' ? 'none' : 'going')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    ev.myRsvp === 'going'
                      ? 'bg-primary-solid text-white'
                      : 'bg-secondary-bg border border-border-subtle text-main-text hover:bg-surface-hover'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Going</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setEventRsvp(ev.id, ev.myRsvp === 'interested' ? 'none' : 'interested')
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    ev.myRsvp === 'interested'
                      ? 'bg-primary-soft border border-border-active text-highlight'
                      : 'bg-secondary-bg border border-border-subtle text-secondary-text hover:text-main-text'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>Interested</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
