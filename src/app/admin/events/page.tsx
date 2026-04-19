'use client';

import { useEffect, useState } from 'react';
import { getEvents, addEvent, getLoggedInUser } from '@/lib/store';
import { formatDate } from '@/lib/utils';
import { CampusEvent, EventCategory } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

const EVENT_CATEGORIES: EventCategory[] = ['cultural', 'technical', 'sports', 'workshop', 'fest', 'other'];

const CATEGORY_BADGE_VARIANT: Record<string, 'green' | 'red' | 'yellow' | 'blue' | 'gray'> = {
  cultural: 'blue',
  technical: 'green',
  sports: 'red',
  workshop: 'yellow',
  fest: 'blue',
  other: 'gray',
};

const INITIAL_FORM = {
  title: '',
  description: '',
  eventDate: '',
  location: '',
  category: 'cultural' as EventCategory,
  maxParticipants: 100,
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [userId, setUserId] = useState('');

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) setUserId(user.id);
    setEvents(getEvents());
  }, []);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.eventDate || !form.location.trim()) return;
    addEvent({
      title: form.title.trim(),
      description: form.description.trim(),
      eventDate: new Date(form.eventDate).toISOString(),
      location: form.location.trim(),
      category: form.category,
      maxParticipants: form.maxParticipants,
      createdBy: userId,
    });
    setEvents(getEvents());
    setForm(INITIAL_FORM);
    setShowModal(false);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text">Manage Events</h1>
          <p className="text-text-dim mt-1">Create and manage campus events</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
        >
          {/* Plus icon */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Create Event
        </button>
      </div>

      {/* Event list */}
      <div className="space-y-4">
        {events.length === 0 && (
          <div className="text-center py-16 text-text-muted">
            No events created yet. Click &quot;Create Event&quot; to get started.
          </div>
        )}

        {events.map((event) => {
          const progressPercent = event.maxParticipants > 0
            ? Math.min(100, Math.round((event.registeredCount / event.maxParticipants) * 100))
            : 0;

          return (
            <div
              key={event.id}
              className="bg-bg-secondary border border-border rounded-xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-semibold text-text">{event.title}</h3>
                    <Badge variant={CATEGORY_BADGE_VARIANT[event.category] || 'gray'}>
                      {event.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-text-dim mt-1 line-clamp-2">{event.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
                {/* Calendar icon */}
                <span className="flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {formatDate(event.eventDate)}
                </span>
                {/* Location icon */}
                <span className="flex items-center gap-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {event.location}
                </span>
              </div>

              {/* Registration progress */}
              <div className="space-y-1">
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
            </div>
          );
        })}
      </div>

      {/* Create Event Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Create Event">
        <form onSubmit={handleCreate} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Event title"
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Event description"
              rows={3}
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Date</label>
            <input
              type="date"
              value={form.eventDate}
              onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Event location"
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as EventCategory })}
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              {EVENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Max Participants */}
          <div>
            <label className="block text-sm font-medium text-text mb-1">Max Participants</label>
            <input
              type="number"
              value={form.maxParticipants}
              onChange={(e) => setForm({ ...form, maxParticipants: parseInt(e.target.value) || 0 })}
              min={1}
              required
              className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-accent text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
          >
            Create Event
          </button>
        </form>
      </Modal>
    </div>
  );
}
