'use client';

import { useEffect, useState } from 'react';
import { getLostFound, addLostFoundItem, resolveLostFoundItem, getLoggedInUser } from '@/lib/store';
import { timeAgo } from '@/lib/utils';
import { LostFoundItem } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

type TabFilter = 'all' | 'lost' | 'found';

export default function LostFoundPage() {
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [tab, setTab] = useState<TabFilter>('all');
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [formType, setFormType] = useState<'lost' | 'found'>('lost');
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formLocation, setFormLocation] = useState('');

  useEffect(() => {
    const user = getLoggedInUser();
    if (user) {
      setUserId(user.id);
      setUserName(user.fullName);
    }
    setItems(getLostFound());
  }, []);

  const filteredItems = tab === 'all' ? items : items.filter((i) => i.type === tab);

  const handleSubmit = () => {
    if (!formTitle.trim() || !formDesc.trim() || !formLocation.trim()) return;

    addLostFoundItem({
      type: formType,
      title: formTitle.trim(),
      description: formDesc.trim(),
      location: formLocation.trim(),
      postedBy: userId,
      postedByName: userName,
    });
    setItems(getLostFound());
    setFormTitle('');
    setFormDesc('');
    setFormLocation('');
    setFormType('lost');
    setShowModal(false);
  };

  const handleResolve = (id: string) => {
    resolveLostFoundItem(id);
    setItems(getLostFound());
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text">Lost &amp; Found</h1>
          <p className="text-text-dim mt-1">Report or find lost items on campus</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent text-white text-sm font-medium rounded-xl hover:opacity-90 transition self-start sm:self-auto"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Report Item
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-bg-tertiary p-1 rounded-xl w-fit">
        {(['all', 'lost', 'found'] as TabFilter[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium rounded-lg capitalize transition ${
              tab === t
                ? 'bg-bg-secondary text-text shadow-sm'
                : 'text-text-muted hover:text-text-dim'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Card Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-bg-secondary border border-border rounded-xl p-12 text-center">
          <p className="text-text-muted">No items to show</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isResolved = item.status === 'resolved';
            const isOwn = item.postedBy === userId;

            return (
              <div
                key={item.id}
                className={`bg-bg-secondary border border-border rounded-xl p-4 space-y-3 transition ${
                  isResolved ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={item.type === 'lost' ? 'red' : 'green'}>
                    {item.type.toUpperCase()}
                  </Badge>
                  {isResolved && <Badge variant="gray">Resolved</Badge>}
                </div>

                <h3 className="font-semibold text-text">{item.title}</h3>

                <p className="text-sm text-text-dim line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-1.5 text-text-muted text-xs">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{item.location}</span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-border">
                  <div className="text-xs text-text-muted">
                    <span className="text-text-dim">{item.postedByName}</span>{' '}
                    &middot; {timeAgo(item.createdAt)}
                  </div>
                  {isOwn && !isResolved && (
                    <button
                      onClick={() => handleResolve(item.id)}
                      className="text-xs font-medium text-success hover:underline"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Report Item Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Report Item">
        <div className="space-y-4">
          {/* Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">Type</label>
            <div className="flex gap-3">
              {(['lost', 'found'] as const).map((t) => (
                <label
                  key={t}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition text-sm ${
                    formType === t
                      ? t === 'lost'
                        ? 'border-danger bg-danger/10 text-danger'
                        : 'border-success bg-success/10 text-success'
                      : 'border-border text-text-dim hover:border-text-muted'
                  }`}
                >
                  <input
                    type="radio"
                    name="itemType"
                    value={t}
                    checked={formType === t}
                    onChange={() => setFormType(t)}
                    className="sr-only"
                  />
                  <span className="capitalize font-medium">{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">Title</label>
            <input
              type="text"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              placeholder="e.g. Blue Wireless Earphones"
              className="w-full bg-panel border border-border rounded-lg px-3 py-2.5 text-sm text-text placeholder:text-text-muted outline-none focus:border-accent transition"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">Description</label>
            <textarea
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
              placeholder="Describe the item, any distinguishing features..."
              rows={3}
              className="w-full bg-panel border border-border rounded-lg px-3 py-2.5 text-sm text-text placeholder:text-text-muted outline-none focus:border-accent transition resize-none"
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">Location</label>
            <input
              type="text"
              value={formLocation}
              onChange={(e) => setFormLocation(e.target.value)}
              placeholder="e.g. Central Library, LHC Room 204"
              className="w-full bg-panel border border-border rounded-lg px-3 py-2.5 text-sm text-text placeholder:text-text-muted outline-none focus:border-accent transition"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!formTitle.trim() || !formDesc.trim() || !formLocation.trim()}
            className="w-full py-2.5 bg-accent text-white text-sm font-medium rounded-xl hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Submit Report
          </button>
        </div>
      </Modal>
    </div>
  );
}
