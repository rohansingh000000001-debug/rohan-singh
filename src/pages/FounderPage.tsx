import React from 'react';
import { ArrowRight, Heart, MessageCircle, Quote } from 'lucide-react';
import { SmartAvatar } from '../components/VisualMedia';
import { useCommunity } from '../context/CommunityContext';
import { FOUNDER_DATA } from '../data/seedData';

export function FounderPage() {
  const { navigate } = useCommunity();

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8">
      {/* Hero Profile Card */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle overflow-hidden shadow-lg">
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative">
              <SmartAvatar
                src={FOUNDER_DATA.portrait}
                name={FOUNDER_DATA.name}
                sizeClass="w-44 h-44 sm:w-52 sm:h-52"
                ringClass="border-4 border-primary-soft shadow-2xl"
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col gap-3">
            <span className="text-xs font-semibold text-highlight tracking-wide">
              Founder & Community Builder · {FOUNDER_DATA.handle}
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-main-text">
              {FOUNDER_DATA.name} — {FOUNDER_DATA.title}
            </h1>
            <p className="text-sm font-medium text-highlight">{FOUNDER_DATA.tagline}</p>
            <p className="font-body text-[15px] leading-relaxed text-secondary-text max-w-prose">
              {FOUNDER_DATA.bio}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-solid hover:bg-primary-accent text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Community Feed</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('groups')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-bg border border-border-subtle hover:bg-surface-hover text-main-text text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-highlight" />
                <span>Join Sahwajpur Adda</span>
              </button>
            </div>
          </div>
        </div>

        {/* Community Impact Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 sm:px-8 py-5 bg-secondary-bg border-t border-border-subtle">
          {FOUNDER_DATA.impactStats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-headline text-2xl font-bold text-main-text tabular-nums">
                {stat.value}
              </span>
              <span className="text-xs text-secondary-text">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Founder's Message */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-6 sm:p-8 flex flex-col gap-4">
        <div className="flex items-center gap-2.5 text-highlight">
          <Quote className="w-5 h-5" />
          <h2 className="font-headline text-xl font-semibold text-main-text">
            Founder&apos;s Message
          </h2>
        </div>
        <blockquote className="font-body text-base sm:text-lg leading-relaxed text-main-text max-w-3xl">
          &ldquo;{FOUNDER_DATA.message}&rdquo;
        </blockquote>
        <div className="flex items-center gap-2 text-xs text-secondary-text pt-2 border-t border-border-subtle">
          <Heart className="w-3.5 h-3.5 text-highlight fill-current" />
          <span>Rohan Singh · Sahwajpur Group</span>
        </div>
      </section>

      {/* Platform Journey Timeline */}
      <section className="rounded-2xl bg-card-bg border border-border-subtle p-6 sm:p-8 flex flex-col gap-6">
        <div>
          <h2 className="font-headline text-2xl font-semibold text-main-text">
            Platform Journey Timeline
          </h2>
          <p className="text-sm text-secondary-text">
            How a small circle of 18 friends grew into Sahwajpur&apos;s digital home
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FOUNDER_DATA.timeline.map((step) => (
            <div
              key={step.year}
              className="p-5 rounded-xl bg-secondary-bg border border-border-subtle flex flex-col gap-2"
            >
              <span className="font-mono text-xs font-semibold text-highlight tabular-nums">
                {step.year}
              </span>
              <h3 className="font-title text-base font-semibold text-main-text">{step.title}</h3>
              <p className="text-sm text-secondary-text leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
