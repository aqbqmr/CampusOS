'use client';

import { useEffect, useState } from 'react';
import { getEvents, registerForEvent, unregisterFromEvent, getLoggedInUser } from '@/lib/store';
import { formatDate } from '@/lib/utils';
import { CampusEvent, EventCategory } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

const CATEGORIES: { label: string; value: EventCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Cultural', value: 'cultural' },
  { label: 'Technical', value: 'technical' },
  { label: 'Sports', value: 'sports' },
  { label: 'Workshop', value: 'workshop' },
  { label: 'Fest', value: 'fest' },
];

const CATEGORY_BADGE_VARIANT: Record<string, 'green' | 'red' | 'yellow' | 'blue' | 'gray'> = {
  cultural: 'blue',
  technical: 'green',
  sports: 'red',
  workshop: 'yellow',
  fest: 'blue',
  other: 'gray',
};

const DATE_CHIP_COLORS: Record<string, string> = {
  cultural: 'bg-accent/15 text-accent',
  technical: 'bg-success/15 text-success',
  sports: 'bg-danger/15 text-danger',
  workshop: 'bg-warning/15 text-warning',
  fest: 'bg-accent/15 text-accent',
  other: 'bg-bg-tertiary text-text-dim',
};

export default function EventsFeed() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [filter, setFilter] = useState<EventCategory | 'all'>('all');
  const [userId, setUserId] = useState<string>('');

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) setUserId(user.id);
    setEvents(getEvents());
  }, []);

  function handleToggleRegister(eventId: string) {
    const event = events.find((e) => e.id === eventId);
    if (!event || !userId) return;

    const isRegistered = event.registeredStudents.includes(userId);
    if (isRegistered) {
      unregisterFromEvent(eventId, userId);
    } else {
      if (event.registeredCount >= event.maxParticipants) return;
      registerForEvent(eventId, userId);
    }
    setEvents(getEvents());
  }

  const filtered = filter === 'all' ? events : events.filter((e) => e.category === filter);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Campus Events</h1>
        <p className="text-text-dim mt-1">Discover and register for upcoming events</p>
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setFilter(cat.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              filter === cat.value
                ? 'bg-accent text-white'
                : 'bg-bg-secondary border border-border text-text-dim hover:text-text hover:border-accent/30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Event feed */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted">
            No events found in this category.
          </div>
        )}

        {filtered.map((event) => {
          const eventDate = new Date(event.eventDate);
          const day = eventDate.getDate();
          const month = eventDate.toLocaleString('en-US', { month: 'short' }).toUpperCase();
          const isRegistered = event.registeredStudents.includes(userId);
          const isFull = event.registeredCount >= event.maxParticipants;
          const progressPercent = event.maxParticipants > 0
            ? Math.min(100, Math.round((event.registeredCount / event.maxParticipants) * 100))
            : 0;

          return (
            <div
              key={event.id}
              className="bg-bg-secondary border border-border rounded-xl p-4 md:p-5 flex gap-4 hover:border-accent/20 transition"
            >
              {/* Date chip */}
              <div
                className={`flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center ${
                  DATE_CHIP_COLORS[event.category] || DATE_CHIP_COLORS.other
                }`}
              >
                <span className="text-xl font-bold leading-none">{day}</span>
                <span className="text-[10px] font-semibold tracking-wider mt-0.5">{month}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-text truncate">{event.title}</h3>
                  <Badge variant={CATEGORY_BADGE_VARIANT[event.category] || 'gray'}>
                    {event.category}
                  </Badge>
                </div>

                <p className="text-sm text-text-dim line-clamp-2">{event.description}</p>

                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  {/* Location icon */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{event.location}</span>
                  <span className="mx-1">|</span>
                  <span>{formatDate(event.eventDate)}</span>
                </div>

                {/* Bottom row: progress + register button */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  {/* Spots counter with progress bar */}
                  <div className="flex-1 max-w-[220px] space-y-1">
                    <div className="flex justify-between text-xs text-text-muted">
                      <span>{event.registeredCount} / {event.maxParticipants} registered</span>
                      <span>{progressPercent}%</span>
                    </div>
                    <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          progressPercent >= 90 ? 'bg-danger' : progressPercent >= 70 ? 'bg-warning' : 'bg-accent'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Register / Unregister button */}
                  <button
                    onClick={() => handleToggleRegister(event.id)}
                    disabled={!isRegistered && isFull}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                      isRegistered
                        ? 'bg-success/15 text-success hover:bg-success/25'
                        : isFull
                        ? 'bg-bg-tertiary text-text-muted cursor-not-allowed'
                        : 'bg-accent text-white hover:opacity-90'
                    }`}
                  >
                    {isRegistered ? 'Registered \u2713' : isFull ? 'Full' : 'Register'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
